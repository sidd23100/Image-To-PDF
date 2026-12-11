    import { PDFDocument, PageSizes } from 'pdf-lib'
    import { appError } from '../utils/appError.js'

    const pdfGenerationService = async (imageBuffer) => {
        try {

            const pdfDoc = await PDFDocument.create()
            for (var image of imageBuffer) {

                // embeded the images (Arraybuffer data)
                const jpgImage = await pdfDoc.embedJpg(image)

                // add the new page
                const page = pdfDoc.addPage([595.28, 841.89])

                // draw the embeded image on page

                page.drawImage(jpgImage, {
                    x: 0,
                    y: 0,
                    width: 595.28,
                    height: 841.89 
                })
            }

            const Uint8Array = await pdfDoc.save()
            return Uint8Array 

        }
        catch (error) {
            throw new appError(400, 'pdf generation proceess failed', error)
        }
    }

    export { pdfGenerationService }