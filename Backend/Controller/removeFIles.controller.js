import { appError } from "../utils/appError.js"
import { unlink } from 'node:fs/promises'

const removeFileController = async(filePath) => {
    try{
        await unlink(filePath)
    }
    catch(error){
        throw new appError(500, 'failed to cleanup', error)
    }
}

export { removeFileController }