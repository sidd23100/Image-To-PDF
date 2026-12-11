import sharp from "sharp"
import { appError } from "../utils/appError.js"

const imageProceesingService = async (input_path) => {
    try {
        const metadata = await sharp(input_path).metadata()
        const metaDetails = {
            format : metadata.format,
            mediaType : metadata.mediaType,
            width : metadata.width,
            height : metadata.height,
            density : metadata.density,     
        }

        return metaDetails
    }
    catch (error) {
        throw new appError(400, 'failed to process image metadata', error)
    }
}

/// async function for convert uploaded images format to jpeg
const imageFormatConverstionService = async(input_path) => {
  try{
      const data = await sharp(input_path, {failOn : "none"}) 
                .rotate()
                .resize(2480, 3508, { 
                    fit : 'contain',
                    background : ({r : 255, g : 255, b : 255, alpha : 1}),
                    position : 'center'
                })
                .jpeg({quality : 80})
                // toBuffer returns the data and info ,
                //  data - contains the actual converted jpeg image in binary format
                // info - contains the details about processed images (format, width, height, channels, size) 
                // .toBuffer({ resolveWithObject : true })
                .toBuffer()
     return data           
  }
  catch(error){
    throw new appError(400, 'failed to process image format', error)
  }
}

export { imageProceesingService, imageFormatConverstionService }