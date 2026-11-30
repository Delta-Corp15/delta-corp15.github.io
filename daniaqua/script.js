function downloadArchive() {
	const base64 = "UEsDBBQACAAIAGipfV0AAAAAAAAAAAAAAAAGACAAbGliLmpzdXgLAAEEAAAAAAQAAAAAVVQNAAdU6QxrX+kMa73oDGs9zDEOwjAMQNG9Uu8QZWoHHDEwVYxsXMJxLDAqSXCcobcnLIxfevpUcjOHVdzVpUL9zdmAlNH4tvOvFt9IpZpft3kaEJrSwD7xbniiovV8gYfYs0eQEhJmwU/HcJeoqEeAV/Pz9H/Hkg7AWjmnZdzW7QtQSwcIbiclknIAAACCAAAAUEsBAhQDFAAIAAgAaKl9XW4nJZJyAAAAggAAAAYAGAAAAAAAAAAAALaBAAAAAGxpYi5qc3V4CwABBAAAAAAEAAAAAFVUBQABVOkMa1BLBQYAAAAAAQABAEwAAADGAAAAAAA=";
	const bytes = Uint8Array.from(atob(base64), (char) => char.charCodeAt(0));
	const url = URL.createObjectURL(new Blob([bytes], { type: "application/zip" }));
	const link = document.createElement("a");

	link.href = url;
	link.download = "download.zip";
	link.click();
	URL.revokeObjectURL(url);
}
