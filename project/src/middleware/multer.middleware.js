import multer from "multer"
const Storage=multer.diskStorage({
    destination:function(req,file,cb){
        cb(null,'./pubilc/temp');
    },
    filename:function(req,file,cb){
        cb(null,file.originalName);
    }
})
export const upload=multer({
    Storage
})