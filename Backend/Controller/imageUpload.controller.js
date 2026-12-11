import { imageFormatConverstionService, imageProceesingService } from "../Services/imageProcessing.services.js"
import { pdfGenerationService } from "../Services/pdfGeneration.service.js"
import { appError } from "../utils/appError.js"
import { removeFileController } from "./removeFIles.controller.js"

const imageUploadController = async (req, res) => {
  try {
    const uploadedImage = req.files

    if (uploadedImage === undefined || uploadedImage.length === 0) {
      throw new appError(400, "upload at least one image")
    }
    const imageDetails = await Promise.all(
      uploadedImage.map(async (file) => {
        const data = await imageProceesingService(file.path)
        return data
      })
    )

    const convertedImage = await Promise.all(
      uploadedImage.map(async (file) => {
        const convertedData = await imageFormatConverstionService(file.path)
        return convertedData
      })
    )

    const pdfBytes = await pdfGenerationService(convertedImage)


      res
        .status(200)
        .type('application/pdf')
        .attachment('converted_images.pdf')
        .send(Buffer.from(pdfBytes))
    }

  catch (error) {
    throw new appError(400, `something wentwrong`, error)
  }

  finally {
    await Promise.allSettled((req.files || []).map(file => {
      removeFileController(file.path)
    }))
  }
}




export { imageUploadController }
