import multer from "multer"
import { appError } from "../utils/appError.js"

const storage = multer.diskStorage({
    destination : function(req, file, cb){
        cb(null, "./images")
    },
    filename : function(req, file, cb){
        cb(null, `${Date.now()}_${file.originalname}`)
    }
})

const upload = multer({
    storage,
    limits : {fileSize : 5 * 1024 * 1024},
    fileFilter : (req, file, cb) => {
        const allowedTypes = /^image\/(jpeg|jpg|png)$/i
        const isValidFormat = allowedTypes.test(file.mimetype)

        if(isValidFormat){
            cb(null, true)
        }
        else{
            cb(new appError(400, `Only jpg, png, jpeg format are allowed`))
        }
    }

})

export { upload }