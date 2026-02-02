import { promises as fs} from 'fs';
import path from 'path';
import type {ZRECEIPT, ZCATEGORY, ZSUBCATEGORY} from "./types.js";
import db, {appleEpochSecondsToDate} from "./db.js";

const paperlessPath = './Paperless Library.paperless/';
const destPath = '/Users/you/Documents/Scans/FromPaperless/';
const dryrun = true;

type Row = Pick<ZRECEIPT, 'ZDATE' | 'ZMERCHANT' | 'ZPATH' | 'Z_PK'>
    & { category: ZCATEGORY["ZNAME"]}
    & { subcategory: ZSUBCATEGORY["ZNAME"]}
    & { tags: string }
;

const rows = db.prepare<any, Row>(
    `SELECT r.Z_PK, r.ZMERCHANT, r.ZDATE, r.ZPATH,
            c.ZNAME as category,
            sc.ZNAME as subcategory,
            GROUP_CONCAT(t.ZNAME, ', ') as tags
        FROM ZRECEIPT r
        LEFT JOIN ZCATEGORY c on r.ZCATEGORY = c.Z_PK
        LEFT JOIN ZSUBCATEGORY sc on r.ZSUBCATEGORY = sc.Z_PK
        LEFT JOIN Z_14TAGS as tagJoin on tagJoin.Z_14RECEIPTS1 = r.Z_PK
        LEFT JOIN ZTAG as t on tagJoin.Z_18TAGS = t.Z_PK
        GROUP BY r.Z_PK
        ORDER BY r.ZMERCHANT 
            ;`
).all([]);


const parsed = rows.map(row => ({
    id: row.Z_PK,
    name: row.ZMERCHANT,
    date: appleEpochSecondsToDate(row.ZDATE),
    path:row.ZPATH,
    category: row.category,
    subcategory: row.subcategory,
    tags: row.tags,
}));


async function processRows() {
    for (let i = 0; i < parsed.length; i++) {
        const r = parsed[i];
        if (!r) {
            console.log('NULL ROW:', i);
            continue;
        }
        let newPath = destPath;
        if (r.category !== null && r.category.trim() !== '') {
            newPath += `${r.category}/`;
        } else {
            newPath += 'Uncategorized/';
        }
        
        // Set up tag stuff.
        let tagsConsumed = false;
        const hasTags = r.tags !== null && r.tags.trim() !== '';
        let tag;
        if (hasTags) {
            tag = r.tags.replace(/, /g, '_');
        }
        
        // Subcategory: folder if present, else tag if present (and not duplicating category), 
        // otherwise no need for an extra step in the path.
        if (r.subcategory !== null && r.subcategory.trim() !== '') {
            newPath += `${r.subcategory}/`;
        } else if (hasTags) {
            tagsConsumed = true;
            if (tag && !newPath.includes(tag)) {
                newPath += `${tag}/`;
            } else {
                console.log(`Tag present in path already (1): ${tag}, ${newPath}`)
            }
        }
    
        // Filename: date
        newPath += r.date.toISOString().slice(0, 10);
        // Filename: "title"
        newPath += '_' + r.name.replace(/[^a-zA-Z0-9\.]/g, '');
        // const newPath = `${}`
        
        // If tags haven't been popped up to subcat, appened to file name
        if (!tagsConsumed && hasTags) {
            if (tag && !newPath.includes(tag)) {
                newPath += '__' + tag;
            } else {
                console.log(`Tag present in path already (2): ${tag}, ${newPath}`)
            }
        }
        
        // Filename: extension
        if (!r.path.toLowerCase().endsWith('.pdf')) {
            console.log('NOT PDF:', r.path, r.name)
            newPath += '.' + r.path.split('\.').pop();
        } else {
            newPath += '.pdf';
        }
        console.log(`${r.path} --> ${newPath}`);
        if (!dryrun) {
            await copyFileSafe(paperlessPath + r.path, newPath);
        }
    }
}
processRows();

async function copyFileSafe(src: string, dest: string) {
    try {
        await fs.mkdir(path.dirname(dest), { recursive: true });
        await fs.copyFile(src, dest);
    } catch (e) {
        console.error(`ERROR COPYING ${src} TO ${dest}: ${(e as Error).message}`);
    }
}