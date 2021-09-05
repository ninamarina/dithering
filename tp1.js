// Cargamos una imagen 
function handleFiles(e)
{
    // abrir el archivo
    console.log("> Cargando imagen...");
    var URL      = window.webkitURL || window.URL;
    // canvas de entrada, de dithering y de diferencias
    var canvasinput  = document.getElementById('canvasinput');
    var canvasinput2  = document.getElementById('canvasinput2');
    var contextinput  = canvasinput.getContext('2d');
    var contextinput2  = canvasinput2.getContext('2d');
    var url      = URL.createObjectURL(e.target.files[0]);
    var img      = new Image();

    // limpiamos el canvas
    contextinput.clearRect(0, 0, canvasinput.width, canvasinput.height);  
    contextinput2.clearRect(0, 0, canvasinput.width, canvasinput.height);  

    // dibujamos en el canvas (ojo que es asincrónica!)
    img.onload = function() 
    {
        // mostramos la imagen cargada
        canvasinput.width  = img.naturalWidth;
        canvasinput.height = img.naturalHeight;
        contextinput.drawImage(img, 0, 0);
        canvasinput2.width  = img.naturalWidth;
        canvasinput2.height = img.naturalHeight;
        contextinput2.drawImage(img, 0, 0);
        console.log("> ... imagen cargada!");

        // computamos dither y diferencia
        recomputeImages();
    }

    img.src = url;
}

// Computa las imágenes dereivadas (dither y substraction)
function recomputeImages() 
{
    console.log("> Computando dithering y diferencias...");
    // obtenemos los canvas
    var canvasinput   = document.getElementById('canvasinput');
    var canvasresult  = document.getElementById('canvasresult');
    var canvasdiff    = document.getElementById('canvasdiff');
    var contextinput  = canvasinput.getContext('2d');
    var contextresult = canvasresult.getContext('2d');
    var contextdiff   = canvasdiff.getContext('2d'); 
    var canvasinput2   = document.getElementById('canvasinput2');
    var canvasresult2  = document.getElementById('canvasresult2');
    var canvasdiff2    = document.getElementById('canvasdiff2');
    var contextinput2  = canvasinput2.getContext('2d');
    var contextresult2 = canvasresult2.getContext('2d');
    var contextdiff2   = canvasdiff2.getContext('2d'); 

    // obtener niveles 
    var levels = document.getElementById('inputlevels').value;   

    // limpiamos el canvas
    contextresult.clearRect(0, 0, canvasresult.width, canvasresult.height);
    contextdiff.clearRect(0, 0, canvasdiff.width, canvasdiff.height);  
    contextresult2.clearRect(0, 0, canvasresult.width, canvasresult.height);
    contextdiff2.clearRect(0, 0, canvasdiff.width, canvasdiff.height);  

    // filtramos la imagen
    // creamos la imagen nueva (slice copia los datos)
    var ditherimg = new ImageData( contextinput.getImageData(0, 0, canvasinput.width, canvasinput.height).data, 
                                            canvasinput.width, 
                                            canvasinput.height );
    var ditherimg2 = new ImageData( contextinput2.getImageData(0, 0, canvasinput.width, canvasinput.height).data, 
        canvasinput.width, 
        canvasinput.height );
    
    // filtrado
    dither(ditherimg,levels,floydVar)

    // mostramos el resultado despuás del filtrado
    canvasresult.width  = canvasinput.width;
    canvasresult.height = canvasinput.height;
    contextresult.putImageData( ditherimg, 0, 0 );
    canvasresult.toDataURL('image/png');

    // filtrado con Jarvis
    dither(ditherimg2,levels,jarvisVar)

    // mostramos el resultado despuás del filtrado
    canvasresult2.width  = canvasinput2.width;
    canvasresult2.height = canvasinput2.height;
    contextresult2.putImageData(ditherimg2, 0, 0 );
    canvasresult.toDataURL('image/png');

    // diferencias
    // creamos la imagen nueva (slice copia los datos)
    var subsimg = new ImageData( contextinput.getImageData(0, 0, canvasinput.width, canvasinput.height).data, 
                                                canvasinput.width, 
                                                canvasinput.height );

    var subsimg2 = new ImageData( contextinput.getImageData(0, 0, canvasinput.width, canvasinput.height).data, 
        canvasinput.width, 
        canvasinput.height );

    // filtrado
    substraction(subsimg,ditherimg,subsimg)
    substraction(subsimg2,ditherimg2,subsimg2)

    // mostramos el resultado despuás del filtrado
    canvasdiff.width  = canvasinput.width;
    canvasdiff.height = canvasinput.height;
    contextdiff.putImageData( subsimg, 0, 0 );
    canvasdiff.toDataURL('image/png');

    canvasdiff2.width  = canvasinput2.width;
    canvasdiff2.height = canvasinput2.height;
    contextdiff2.putImageData( subsimg2, 0, 0 );
    canvasdiff2.toDataURL('image/png');

    console.log("> ... finalizado!");
}

// Inicialización del documento
window.onload = function() 
{
    // asocio inputfile a la función addImage
    var inputfile   = document.getElementById('inputfile');
    inputfile.addEventListener('change', handleFiles);

    // asocio inputlevels a la función recomputeImages()
    var inputlevels   = document.getElementById('inputlevels');
    inputlevels.addEventListener('change', recomputeImages);

    console.log("> HTML listo!");
};



