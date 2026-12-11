import { Router } from "express"
import { imageUploadController } from "../Controller/imageUpload.controller.js"
import { upload } from "../Middleware/UploadImage.middleware.js"

const router = Router()

router.route('/image/uploads').post(upload.array("image", 10),imageUploadController)

export { router }