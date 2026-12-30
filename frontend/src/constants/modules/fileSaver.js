// FileSaver facade (semantic replacement for webpack module 21a6).
import FileSaver from "file-saver";
export const saveAs = FileSaver.saveAs;
export const fileSaver = FileSaver;
export default FileSaver;
