export type ZAUTOFILL = {
    Z_PK: number;
    Z_ENT: number;
    Z_OPT: number;
    ZCUSTOMITEM: number;
    ZDATA: string;
};

export type ZCATEGORY = {
    Z_PK: number;
    Z_ENT: number;
    Z_OPT: number;
    ZNAME: string;
    ZORIGINALUID: string;
};

export type ZCOLLECTION = {
    Z_PK: number;
    Z_ENT: number;
    Z_OPT: number;
    ZSORTINDEX: number;
    ZTYPE: number;
    ZPARENT: number;
    ZNAME: string;
    ZORIGINALUID: string;
    ZREPORTDATA: string; // blob;
    ZSMARTSEARCH: string; // blob;
};

export type Z_3RECEIPTS = {
    Z_3COLLECTIONS: number;
    Z_14RECEIPTS: number;
};

export type ZCUSTOM3 = {
    Z_PK: number;
    Z_ENT: number;
    Z_OPT: number;
    ZNAME: string;
};

export type ZCUSTOM4 = {
    Z_PK: number;
    Z_ENT: number;
    Z_OPT: number;
    ZNAME: string;
};

export type ZCUSTOM5 = {
    Z_PK: number;
    Z_ENT: number;
    Z_OPT: number;
    ZNAME: string;
};

export type ZCUSTOM6 = {
    Z_PK: number;
    Z_ENT: number;
    Z_OPT: number;
    ZNAME: string;
};

export type ZCUSTOMITEM = {
    Z_PK: number;
    Z_ENT: number;
    Z_OPT: number;
    ZCUSTOMID: number;
    ZTYPE: number;
    ZNAME: string;
};

export type Z_8DATATYPES = {
    Z_8CUSTOMITEMS: number;
    Z_10DATATYPES: number;
};

export type ZCUSTOMRECEIPTITEM = {
    Z_PK: number;
    Z_ENT: number;
    Z_OPT: number;
    ZCHECKBOXDATA: number;
    ZINTEGERDATA: number;
    ZRECEIPT: number;
    ZTYPE: number;
    ZDATEDATA: number; // timestamp;
    ZDECIMALDATA: number;
    ZSTRINGDATA: string;
};

export type ZDATATYPE = {
    Z_PK: number;
    Z_ENT: number;
    Z_OPT: number;
    ZTYPEID: number;
    ZNAME: string;
    ZFIELDORDERARRAY: string; // blob;
};

export type ZMERCHANT = {
    Z_PK: number;
    Z_ENT: number;
    Z_OPT: number;
    ZNAME: string;
    ZORIGINALUID: string;
    ZEXTENSIBLEPROPERTIESDATA: string; // blob;
};

export type ZMERCHANTINFO = {
    Z_PK: number;
    Z_ENT: number;
    Z_OPT: number;
    ZMERCHANT: number;
    ZADDRESS: string;
    ZNUMBER: string;
};

export type ZPAYMENTMETHOD = {
    Z_PK: number;
    Z_ENT: number;
    Z_OPT: number;
    ZTYPE: number;
    ZNAME: string;
    ZORIGINALUID: string;
};

export type ZRECEIPT = {
    Z_PK: number;
    Z_ENT: number;
    Z_OPT: number;
    ZINBOXVALUE: number;
    ZINTRASHVALUE: number;
    ZNUMPAGES: number;
    ZOCRATTEMPTEDVALUE: number;
    ZREIMBURSABLE: number;
    ZTHUMBNAILPAGE: number;
    ZCATEGORY: number;
    ZDATATYPE: number;
    ZPAYMENTMETHOD: number;
    ZSUBCATEGORY: number;
    ZAMOUNT: number;
    ZDATE: number; // timestamp;
    ZIMPORTDATE: number; // timestamp;
    ZSHIPPINGAMOUNT: number;
    ZTAXAMOUNT: number;
    ZTAXAMOUNT2: number;
    ZTIPAMOUNT: number;
    ZAMOUNTASSTRING: string;
    ZCUSTOM1: string;
    ZCUSTOM2: string;
    ZCUSTOM3: string;
    ZCUSTOM4: string;
    ZCUSTOM5: string;
    ZCUSTOM6: string;
    ZFILEHASH: string;
    ZMERCHANT: string;
    ZNOTES: string;
    ZOCRRESULT: string;
    ZORIGINALFILENAME: string;
    ZORIGINALUID: string;
    ZPATH: string;
    ZSHIPPINGAMOUNTASSTRING: string;
    ZSHIPPINGAMOUNTSTRING: string;
    ZTAXAMOUNT2ASSTRING: string;
    ZTAXAMOUNTASSTRING: string;
    ZTAXAMOUNTSTRING2: string;
    ZTHUMBNAILPATH: string;
    ZTIPAMOUNTASSTRING: string;
    ZTIPAMOUNTSTRING: string;
    ZEXTENSIBLEPROPERTIESDATA: string; // blob;
};

export type Z_14TAGS = {
    Z_14RECEIPTS1: number;
    Z_18TAGS: number;
};

export type ZREPORT = {
    Z_PK: number;
    Z_ENT: number;
    Z_OPT: number;
    ZCOLUMNCATEGORY: number;
    ZCOLUMNCUSTOM1: number;
    ZCOLUMNCUSTOM2: number;
    ZCOLUMNCUSTOM3: number;
    ZCOLUMNMERCHANT: number;
    ZCOLUMNNOTES: number;
    ZCOLUMNPAYMENTMETHOD: number;
    ZCOLUMNTAX: number;
    ZINCLUDEARCHIVED: number;
    ZINCLUDERECEIPTS: number;
    ZSHRINKWIDE: number;
    ZSORTBY: number;
    ZSUBTOTALBY: number;
    ZADDITIONALHEADERTEXT: string;
    ZNAME: string;
    ZREPORTTITLE: string;
    ZWINDOWFRAMESTRING: string;
    ZEXTENSIBLEPROPERTIESDATA: string; // blob;
    ZFONT: string; // blob;
    ZSMARTSEARCH: string; // blob;
    ZTABSTOPS: string; // blob;
};

export type ZSUBCATEGORY = {
    Z_PK: number;
    Z_ENT: number;
    Z_OPT: number;
    ZNAME: string;
    ZORIGINALUID: string;
};

export type ZSUBITEM = {
    Z_PK: number;
    Z_ENT: number;
    Z_OPT: number;
    ZREIMBURSABLE: number;
    ZCATEGORYMO: number;
    ZRECEIPT: number;
    ZAMOUNTASFLOAT: number;
    ZSHIPPINGAMOUNT: number;
    ZTAXAMOUNT2: number;
    ZTAXAMOUNTASFLOAT: number;
    ZTIPAMOUNT: number;
    ZAMOUNTASSTRING: string;
    ZNAME: string;
    ZNOTE: string;
    ZORIGINALUID: string;
    ZSHIPPINGAMOUNTASSTRING: string;
    ZSHIPPINGAMOUNTSTRING: string;
    ZTAXAMOUNT2ASSTRING: string;
    ZTAXAMOUNTASSTRING: string;
    ZTAXAMOUNTSTRING2: string;
    ZTIPAMOUNTASSTRING: string;
    ZTIPAMOUNTSTRING: string;
    ZEXTENSIBLEPROPERTIESDATA: string; // blob;
};

export type ZTAG = {
    Z_PK: number;
    Z_ENT: number;
    Z_OPT: number;
    ZNAME: string;
};

export type Z_PRIMARYKEY = {
    Z_ENT: number;
    Z_NAME: string;
    Z_SUPER: number;
    Z_MAX: number;
};

export type Z_METADATA = {
    Z_VERSION: number;
    Z_UUID: string;
    Z_PLIST: string; // blob;
};

export type Z_MODELCACHE = {
    Z_CONTENT: string; // blob;
};
