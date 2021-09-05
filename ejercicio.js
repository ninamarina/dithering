const floydKernel = [
    [[ 1, 0], 7 / 16],
    [[-1, 1], 3 / 16],
    [[ 0, 1], 5 / 16],
    [[ 1, 1], 1 / 16]
];
const jarvisKernel = [
    [[ 1, 0], 7 / 48],
    [[ 2, 0], 5 / 48],
    [[-2, 1], 3 / 48],
    [[-1, 1], 5 / 48],
    [[ 0, 1], 7 / 48],
    [[ 1, 1], 5 / 48],
    [[ 2, 1], 3 / 48],
    [[-2, 2], 1 / 48],
    [[-1, 2], 3 / 48],
    [[ 0, 2], 5 / 48],
    [[ 1, 2], 3 / 48],
    [[ 2, 2], 1 / 48]
];

const floydVar = new Map(floydKernel);
const jarvisVar = new Map(jarvisKernel);

// La imagen que tienen que modificar viene en el parámetro image y contiene inicialmente los datos originales
// es objeto del tipo ImageData ( más info acá https://mzl.la/3rETTC6  )
// Factor indica la cantidad de intensidades permitidas (sin contar el 0)
function dither(image, factor,kernel)
{
    const pixels = image.data; // [r, g, b, a, r, g, b, a, ...]
    const columns = image.width * 4;
    const rows = image.height;
    const getIndex = (i, j) => i + j * columns;
    for (let j = 0; j < rows; j++) {
        for (let i = 0; i < columns; i++) {
            const actual = getIndex(i, j);
            const oldpixel = pixels[actual]
            const newpixel = quantizePixel(oldpixel, factor);
            pixels[actual] = newpixel;
            const quant_error = oldpixel - newpixel;
            kernel.forEach((coef, offsets) => {
                const offsetCol = offsets[0];
                const offsetRow = offsets[1];
                pixels[getIndex(i + offsetCol * 4, j + offsetRow)] =
                    pixels[getIndex(i + offsetCol * 4, j + offsetRow)] + quant_error * coef;
            });
        }
    }
}

function quantizePixel(pixel, factor) {
    return Math.round(Math.round(pixel / (255 / factor)) * (255 / factor));
}

// Imágenes a restar (imageA y imageB) y el retorno en result
function substraction(imageA,imageB,result) 
{
    const pixelsA = imageA.data;
    const pixelsB = imageB.data;
    const length = imageA.width * 4 * imageA.height;
    for (let i = 0; i < length; i++) {
        if (i % 4 !== 3) result.data[i] = Math.abs(pixelsA[i] - pixelsB[i]);
    }
}