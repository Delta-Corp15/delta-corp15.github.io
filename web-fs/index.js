const __extMIMEMap = {
    "aac": "audio/aac",
    "abw": "application/x-abiword",
    "ai": "application/postscript",
    "apk": "application/vnd.android.package-archive",
    "arc": "application/x-freearc",
    "avi": "video/x-msvideo",
    "avif": "image/avif",
    "azw": "application/vnd.amazon.ebook",
    "azw3": "application/vnd.amazon.ebook",
    "bin": "application/octet-stream",
    "bmp": "image/bmp",
    "bz": "application/x-bzip",
    "bz2": "application/x-bzip2",
    "cbr": "application/x-cbr",
    "cbz": "application/x-cbz",
    "cda": "application/x-cdf",
    "class": "application/java-vm",
    "crt": "application/x-x509-ca-cert",
    "crx": "application/x-chrome-extension",
    "csh": "application/x-csh",
    "css": "text/css",
    "csv": "text/csv",
    "db": "application/vnd.sqlite3",
    "deb": "application/vnd.debian.binary-package",
    "der": "application/x-x509-ca-cert",
    "djvu": "image/vnd.djvu",
    "dll": "application/x-msdownload",
    "dmg": "application/x-apple-diskimage",
    "doc": "application/msword",
    "docx": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    "dwg": "image/vnd.dwg",
    "dxf": "image/vnd.dxf",
    "eot": "application/vnd.ms-fontobject",
    "eps": "application/postscript",
    "epub": "application/epub+zip",
    "exe": "application/x-msdownload",
    "flac": "audio/flac",
    "flv": "video/x-flv",
    "geojson": "application/geo+json",
    "gif": "image/gif",
    "glb": "model/gltf-binary",
    "gltf": "model/gltf+json",
    "gpx": "application/gpx+xml",
    "gz": "application/gzip",
    "heic": "image/heic",
    "heif": "image/heif",
    "htm": "text/html",
    "html": "text/html",
    "ibooks": "application/x-ibooks+zip",
    "ico": "image/vnd.microsoft.icon",
    "ics": "text/calendar",
    "img": "application/octet-stream",
    "indd": "application/x-indesign",
    "iso": "application/x-iso9660-image",
    "jar": "application/java-archive",
    "jpeg": "image/jpeg",
    "jpg": "image/jpeg",
    "js": "text/javascript",
    "json": "application/json",
    "jsonld": "application/ld+json",
    "kml": "application/vnd.google-earth.kml+xml",
    "kmz": "application/vnd.google-earth.kmz",
    "m3u8": "application/vnd.apple.mpegurl",
    "m4a": "audio/mp4",
    "m4v": "video/mp4",
    "markdown": "text/markdown",
    "md": "text/markdown",
    "mid": "audio/midi",
    "midi": "audio/midi",
    "mjs": "text/javascript",
    "mkv": "video/x-matroska",
    "mobi": "application/x-mobipocket-ebook",
    "mov": "video/quicktime",
    "mp3": "audio/mpeg",
    "mp4": "video/mp4",
    "mpeg": "video/mpeg",
    "mpkg": "application/vnd.apple.installer+xml",
    "msi": "application/x-msdownload",
    "odp": "application/vnd.oasis.opendocument.presentation",
    "ods": "application/vnd.oasis.opendocument.spreadsheet",
    "odt": "application/vnd.oasis.opendocument.text",
    "oga": "audio/ogg",
    "ogv": "video/ogg",
    "ogx": "application/ogg",
    "opus": "audio/opus",
    "otf": "font/otf",
    "pdf": "application/pdf",
    "pem": "application/x-pem-file",
    "php": "application/x-httpd-php",
    "ply": "model/ply",
    "png": "image/png",
    "ppt": "application/vnd.ms-powerpoint",
    "pptx": "application/vnd.openxmlformats-officedocument.presentationml.presentation",
    "ps": "application/postscript",
    "psd": "image/vnd.adobe.photoshop",
    "rar": "application/vnd.rar",
    "rpm": "application/x-rpm",
    "rtf": "application/rtf",
    "sgml": "text/sgml",
    "sh": "application/x-sh",
    "so": "application/octet-stream",
    "sql": "application/sql",
    "sqlite": "application/vnd.sqlite3",
    "stl": "model/stl",
    "svg": "image/svg+xml",
    "tar": "application/x-tar",
    "tif": "image/tiff",
    "tiff": "image/tiff",
    "topojson": "application/topo+json",
    "torrent": "application/x-bittorrent",
    "ts": "video/mp2t",
    "tsv": "text/tab-separated-values",
    "ttf": "font/ttf",
    "txt": "text/plain",
    "vcf": "text/vcard",
    "vrml": "model/vrml",
    "vsd": "application/vnd.visio",
    "wasm": "application/wasm",
    "wav": "audio/wav",
    "weba": "audio/webm",
    "webm": "video/webm",
    "webp": "image/webp",
    "woff": "font/woff",
    "woff2": "font/woff2",
    "x3d": "model/x3d+xml",
    "xhtml": "application/xhtml+xml",
    "xls": "application/vnd.ms-excel",
    "xlsx": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    "xml": "application/xml",
    "xpi": "application/x-xpinstall",
    "xul": "application/vnd.mozilla.xul+xml",
    "yaml": "text/yaml",
    "yml": "text/yaml",
    "zip": "application/zip",
    "3gp": "video/3gpp",
    "3g2": "video/3gpp2",
    "7z": "application/x-7z-compressed",
    "amr": "audio/amr",
    "au": "audio/basic",
    "cab": "application/vnd.ms-cab-compressed",
    "cr2": "image/x-canon-cr2",
    "nef": "image/x-nikon-nef",
    "orf": "image/x-olympus-orf",
    "sr2": "image/x-sony-sr2",
    "tgz": "application/gzip",
    "xz": "application/x-xz",
    "mpe": "video/mpeg",
    "mpg": "video/mpeg",
    "wma": "audio/x-ms-wma",
    "wmv": "video/x-ms-wmv"
}

function __getMIME(type, MIME2ext) {
    const entries = Object.entries(__extMIMEMap);
    const normalizedType = typeof type === "string" ? type.toLowerCase() : type;
    const index = entries.findIndex(([, MIME]) => MIME === normalizedType);
    
    if (!MIME2ext) return __extMIMEMap[normalizedType] || null;
    else if (index >= 0) return entries[index][0];
    else return null;
}

class __file {
    constructor(fileName) {
        const ext = fileName.split(".").pop().toLowerCase();
        const random = Math.random() * 16 ** 14;
        
        this.name = encodeURIComponent(fileName);
        this.type = __getMIME(ext);
        this.__id = random.toString(16);
        this.__parent = null;
        this.__constructorName = "__file";
    }
}

class __folder {
    constructor(name) {
        const random = Math.random() * 16 ** 14;
        
        this.name = encodeURIComponent(name);
        this.__id = random.toString(16);
        this.__parent = null;
        this.__children = [];
        this.__constructorName = "__folder";
    }
}

function __escaper(text, unescape) {
    if (unescape) {
        return text.replace(/%([0-9A-Fa-f]{2})/g, (_, hex) => String.fromCharCode(parseInt(hex, 16)));
    } else {
        return text.replace(/[\s\S]/g, (match) => '%' + match.charCodeAt(0).toString(16).toUpperCase());
    }
}

const webFS = {
    __elements: [new __folder("C:")],

    __lookFor(name, folder) {
        if (!folder || !Array.isArray(folder.__children)) return undefined;
        const arr = folder.__children;
        const elements = this.__elements.filter(a => arr.includes(a.__id));
        const selected = elements.find(b => b.name === encodeURIComponent(name));
        return selected;
    },

    __link(folder, element) {
        folder.__children.push(element.__id);
        element.__parent = folder.__id;
        this.__elements.push(element);
    },

    __obtainElem(location) {
        if (typeof location !== "string") return undefined;
        const separatedPath = location.split("/").filter(Boolean);
        let currentFolder = this.__elements[0];

        for (const pathElem of separatedPath) {
            if (!currentFolder) return undefined;
            currentFolder = pathElem === currentFolder.name
                ? currentFolder
                : this.__lookFor(pathElem, currentFolder);
        }

        return currentFolder;
    },
    
    createFolder(fileName, location) {
        const folder = new __folder(fileName);
        const currentFolder = this.__obtainElem(location);

        if (!currentFolder) throw new Error("Invalid location");
        if (this.__lookFor(fileName, currentFolder)) throw new Error("Folder already exists");
        if (currentFolder.__constructorName !== "__folder") throw new Error("Invalid location");
        if (currentFolder.__constructorName === "__file") throw new Error("Invalid location");

        this.__link(currentFolder, folder);
    },

    createFile(fileName, location) {
        const file = new __file(fileName);
        const currentFolder = this.__obtainElem(location);

        if (!currentFolder) throw new Error("Invalid location");
        if (this.__lookFor(fileName, currentFolder)) throw new Error("File already exists");
        if (currentFolder.__constructorName !== "__folder") throw new Error("Invalid location");
        if (currentFolder.__constructorName === "__file") throw new Error("Invalid location");

        this.__link(currentFolder, file);
    },

    writeFile(fileName, location, content) {
        const currentFolder = this.__obtainElem(location);
        const file = this.__lookFor(fileName, currentFolder);

        if (!file) throw new Error("File does not exist");
        if (file.__constructorName !== "__file") throw new Error("Invalid file");
        if (currentFolder.__constructorName !== "__folder") throw new Error("Invalid location");
        if (currentFolder.__constructorName === "__file") throw new Error("Invalid location");
        if (!currentFolder) throw new Error("Invalid location");

        file.content = btoa(__escaper(encodeURIComponent(content), true));
    },

    readFile(fileName, location) {
        const currentFolder = this.__obtainElem(location);
        const file = this.__lookFor(fileName, currentFolder);

        if (!file) throw new Error("File does not exist");
        if (file.__constructorName !== "__file") throw new Error("Invalid file");
        if (currentFolder.__constructorName !== "__folder") throw new Error("Invalid location");
        if (currentFolder.__constructorName === "__file") throw new Error("Invalid location");
        if (!currentFolder) throw new Error("Invalid location");

        return __escaper(decodeURIComponent(atob(file.content)), false);
    },

    duplicateFile(fileName, location, newLocation) {
        const currentFolder = this.__obtainElem(location);
        const file = this.__lookFor(fileName, currentFolder);

        if (!file) throw new Error("File does not exist");
        if (file.__constructorName !== "__file") throw new Error("Invalid file");
        if (currentFolder.__constructorName !== "__folder") throw new Error("Invalid location");
        if (currentFolder.__constructorName === "__file") throw new Error("Invalid location");
        if (!currentFolder) throw new Error("Invalid location");

        this.createFile(file.name, newLocation);
        this.writeFile(file.name, newLocation, __escaper(atob(file.content), false));
    },

    duplicateFolder(folderName, location, newLocation) {
        const currentFolder = this.__obtainElem(location);
        const folder = this.__lookFor(folderName, currentFolder);

        if (!folder) throw new Error("Folder does not exist");
        if (folder.__constructorName !== "__folder") throw new Error("Invalid folder");
        if (currentFolder.__constructorName !== "__folder") throw new Error("Invalid location");
        if (currentFolder.__constructorName === "__file") throw new Error("Invalid location");
        if (!currentFolder) throw new Error("Invalid location");

        this.createFolder(folder.name, newLocation);

        for (const childId of folder.__children) {
            const child = this.__elements.find(elem => elem.__id === childId);
            if (child.__constructorName === "__file") {
                this.duplicateFile(child.name, location + "/" + folder.name, newLocation + "/" + folder.name);
            } else if (child.__constructorName === "__folder") {
                this.duplicateFolder(child.name, location + "/" + folder.name, newLocation + "/" + folder.name);
            }
        }
    },

    deleteFile(name, location) {
        const currentFolder = this.__obtainElem(location);
        const file = this.__lookFor(name, currentFolder);

        if (!file) throw new Error("File does not exist");
        if (file.__constructorName !== "__file") throw new Error("Invalid file");
        if (currentFolder.__constructorName !== "__folder") throw new Error("Invalid location");
        if (currentFolder.__constructorName === "__file") throw new Error("Invalid location");
        if (!currentFolder) throw new Error("Invalid location");

        const index = currentFolder.__children.indexOf(file.__id);
        if (index > -1) {
            currentFolder.__children.splice(index, 1);
            const elemIndex = this.__elements.indexOf(file);
            if (elemIndex > -1) {
                this.__elements.splice(elemIndex, 1);
            }
        }
    },

    deleteFolder(name, location) {
        const currentFolder = this.__obtainElem(location);
        const folder = this.__lookFor(name, currentFolder);

        if (!folder) throw new Error("Folder does not exist");
        if (folder.__constructorName !== "__folder") throw new Error("Invalid folder");
        if (currentFolder.__constructorName !== "__folder") throw new Error("Invalid location");
        if (currentFolder.__constructorName === "__file") throw new Error("Invalid location");
        if (!currentFolder) throw new Error("Invalid location");

        for (const childId of folder.__children) {
            const child = this.__elements.find(elem => elem.__id === childId);
            if (child.__constructorName === "__file") {
                this.deleteFile(child.name, location + "/" + folder.name);
            } else if (child.__constructorName === "__folder") {
                this.deleteFolder(child.name, location + "/" + folder.name);
            }
        }

        const index = currentFolder.__children.indexOf(folder.__id);
        if (index > -1) {
            currentFolder.__children.splice(index, 1);
            const elemIndex = this.__elements.indexOf(folder);
            if (elemIndex > -1) {
                this.__elements.splice(elemIndex, 1);
            }
        }
    },

    moveFile(fileName, location, newLocation) {
        this.duplicateFile(fileName, location, newLocation);
        this.deleteFile(fileName, location);
    },

    moveFolder(fileName, location, newLocation) {
        this.duplicateFolder(fileName, location, newLocation);
        this.deleteFolder(fileName, location);
    },

    importFile(location) {
        const folder = this.__obtainElem(location);
        if (!folder) throw new Error("Invalid location");
        if (folder.__constructorName !== "__folder") throw new Error("Invalid location");
        if (folder.__constructorName === "__file") throw new Error("Invalid location");

        const input = document.createElement("input");
        input.type = "file";
        input.multiple = true;

        input.addEventListener("change", (event) => {
            const files = event.target.files;
            for (const file of files) {
                this.createFile(file.name, location);
                const reader = new FileReader();
                reader.onload = () => {
                    this.writeFile(file.name, location, reader.result);
                };
                reader.readAsText(file);
            }
        });

        input.click();
    },

    exportFile(fileName, location) {
        const currentFolder = this.__obtainElem(location);
        const file = this.__lookFor(fileName, currentFolder);
        const fileContent = this.readFile(fileName, location);

        if (!file) throw new Error("File does not exist");
        if (file.__constructorName !== "__file") throw new Error("Invalid file");
        if (currentFolder.__constructorName !== "__folder") throw new Error("Invalid location");
        if (currentFolder.__constructorName === "__file") throw new Error("Invalid location");
        if (!currentFolder) throw new Error("Invalid location");

        const blob = new Blob([fileContent], { type: file.type });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = file.name;
        a.click();
        URL.revokeObjectURL(url);
    },

    exportAsB64(fileName, location) {
        const currentFolder = this.__obtainElem(location);
        const file = this.__lookFor(fileName, currentFolder);

        if (!file) throw new Error("File does not exist");
        if (file.__constructorName !== "__file") throw new Error("Invalid file");
        if (currentFolder.__constructorName !== "__folder") throw new Error("Invalid location");
        if (currentFolder.__constructorName === "__file") throw new Error("Invalid location");
        if (!currentFolder) throw new Error("Invalid location");

        const blob = new Blob([`data:${file.type};base64,${file.content}`], { type: "text/plain" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = file.name + "_b64.txt";
        a.click();
        URL.revokeObjectURL(url);
    },
};

Object.assign(window, {
    __extMIMEMap,
    __getMIME,
    __file,
    __folder,
    webFS,
});