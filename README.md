# Quick Start

### Requirements:

* NodeJS

1. Clone this repo.
2. `cd paperless-export`
3. `npm install`

In `/src/index.ts`, look for these `const`s at the top of the file:
```ts
const paperlessPath = './Paperless Library.paperless/';
const destPath = '/Users/you/Documents/Scans/FromPaperless/';
const dryrun = true;
```
* `paperlessPath` should be the path to your Paperless Library folder.
* `destPath` is where you want to copy the files to.
* `dryrun` won't actually copy the files, but will print out what would happen.

I'd recommend leaving `dryrun` as `true` and making sure you get decent results before running with it `false`. Of course, it copies files from the .paperless folder, so you can always run again to make a second copy attempt.

In `/src/db.ts`, look for this:
```ts
const dbPath = './Paperless Library.paperless/DocumentWallet.documentwalletsql';
```
and change the `dbPath` constant to point to your Paperless database, which is located inside the library package with a `.paperless` extension, and is probably named `DocumentWallet.documentwalletsql`. Right-click on the `.paperless` "file" and choose "Show Package Contents" to find it to view it as a folder and locate the database (or you can use the Terminal and `ls Paperless\ Library.paperless/`)

Once all of those variables are set, run the script with:

```shell
npm run dev
```

## More detailed instructions for the determined user who has little development experience.

#### 1. Make sure you have git installed.

Open a Terminal and run `git --version`. If you don't get a version number in response, you'll need to install **git**. Since this is a tool for a Mac app, it's safe to assume that you're on a Mac. In fact, if you don't have git, when you run `git --version` you should get a prompt to install the Xcode Command Line Tools, which includes git. You can just do as it asks:

```shell
xcode-select --install
```

Alternatively, if you have Homebrew installed, you can just run `brew install git`.

#### 2. Clone this repo.

In Terminal, navigate to a folder where you want to install this. Grab the git url by clicking the "Code" button on the repo's homepage, select "HTTPS" and copying the url. Run `git clone <url>`. It should be this:

```shell
git clone https://github.com/drukepple/paperless-export.git
```
You will now have a folder called `paperless-export` with this repo inside of it. Navigate into it with `cd paperless-export`.

#### 3. Install Node.

It's probably easiest to install Node with the prebuilt packages, but visit [https://nodejs.org/en/download]() for information on how install Node.

Verify you have Node installed by running `node --version` in the Terminal, which should print the installed version number.

#### 4. Install dependencies.

In the Terminal, navigate into the folder that this repo was cloned into (if you haven't already) and run `npm install`. This will install the dependencies listed in `package.json`, namely TypeScript and a sqlite package. Don't worry too much about what these are, as long as the install process completes without error.

#### 5. Edit the script.

See the Quick Start section for details on what to edit in the script. Any text editor will work, but you might need to force a `.ts` file to open with simpler text editors like TextEdit. Try dragging the file directly onto the TextEdit icon.

#### 6. Run the script.

In your Terminal window, run `npm run dev` and watch the output.

# Technical details

This is not a comprehensive analysis of the database that Paperless used, just what I learned in the process of building this script for my purposes.  I was mostly interested in copying the PDF files out of the .paperless package and placing them in a folder structure that mirrored my categories and subcategories, and name them according to the date, document name, and tags if any.

The key table `ZMERCHANT`. This contains a row for each document, whether it's a receipt or a document. Key columns include:
* `Z_PK`: the primary key
* `Z_MERCHANT`: THe document name
* `ZDATE`: The date associated with the document, if it could be OCR'ed or entered manually. THere is a `ZIMPORTDATE` that records when the document was imported into Paperless.
* `ZPATH`: The path to the file relative to the .paperless folder.
* `ZCATEGORY`: The category the document belongs to.
* `ZSUBCATEGORY`: The subcategory the document belongs to.

There are many other columns, including OCR results and money amounts.

The `ZCATEGORY` and `ZSUBCATEGORY` columns are foreign keys to the `ZCATEGORY` and `ZSUBCATEGORY` tables, respectively, which share the same columns, the most interesting of which is the `ZNAME` column.

Tags are individually stored in the `ZTAG` table, essentially a `Z_PK` primary key column and a `Z_NAME` column with the tag string.

Tags are managed in a join table, `Z_14TAGS`, which just stores the `Z_PK` of a `ZRECEIPT` row in the `Z_14RECEIPTS1` column, and a `Z_PK` of a `ZTAG` row in the `Z_18TAGS` column.

I generated types for the database with some queries on the tables, and their columns, and transforming them into TypeScript types. These are in `src/types.ts`.

## Naming Logic

The path and name of the resulting copy is the bulk of the logic in the `processRows` function. In breif, it should end up like `[destinationRoot]/category/subcategory/yyyy-mm-dd_name__tag1__tag2.[extension]`. 
* "name" is normalized to remove all non-alphanumeric characters.
* It will preserve the extension if not a PDF, but will print a line to the console to flag it.
* Category and subcategory are taken from the database.
* If there is no category, it is placed in an `Uncategorized` folder.
* If there is no subcategory, that part of the path is omitted.
* Tags are added to the filename, separated by an underscore (and separated from the name by a double underscore).
  * However, if the tag matches a part of the path or name, it is omitted.
  * For example, if the document is in a path is `Taxes/2021-01-01_W2-2021.pdf`, and the tag is `2021`, the tag is omitted from the filename.
  * Also, iIf there is a tag but no subcategory, the tag is used as the subcategory in the path.

As a note on my logic for utilizing tags: I did not personally take heavy advantage of tags in my library, so this system works for me.  If you wish to do something different with tags, you will get all tags in the `tags` property of the transformed row. It will be a string of tags separated by `, ` (comma space). You can futz with this in the query, or run a `split(', ')` on it to get an array, if that's your preference.
