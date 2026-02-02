import Database from "better-sqlite3";

const dbPath = './Paperless Library.paperless/DocumentWallet.documentwalletsql';

const db: Database.Database = new Database(dbPath);
export default db;


export function appleEpochSecondsToDate(seconds: number): Date {
    const appleEpoch = Date.UTC(2001, 0, 1);
    return new Date(appleEpoch + seconds * 1000);
}