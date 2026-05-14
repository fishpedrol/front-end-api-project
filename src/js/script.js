// declaracoes dos elementos usando DOM 
const videoElements = document.getElementById('video');
const botaoScanear = document.getElementById('btn-texto');
const resultado = document.getElementById('saida');
const canvas = document.getElementById('canvas');

// Funcao para habilitar a camera 
async function configurarcamera() {
    // tratamento de erros
    try{
        // chama API do navegador para solicitar acesso 
        const midia = await navigator.mediaDevices.getUserMedia({
            // habilita a camera traseira 
            video:{facingMode: 'enviroment'},
            // audio nao sera captado
            audio:false
        });
        // recebe a funcao midia para ser executada
        videoElemento.srcObject=midia;
        // forca reproducao do video 
        videoElemento.play();

    }catch(erro){
        resultado.innerText="Erro ao Acessar a camera"
    } 
}

// executando a funcao
configurarcamera();

botaoScanear.onclick = async ()=>{
    botaoScanear.desable=true;
    resultado.innerText="fazendo a leitura do texto... aguarde";

    // define o canvas para iniciar a leitura 
    const contexto = canvas.getContext('2d');

    // ajusta o tamanho do canvas para o tamanho real do video 
    canvas.width = videoElemento.videoWidth;
    canvas.height = videoElemento.videoHeight;

    // aplica filtro para melhorar o OCR 
    contexto.filter= 'contrast(1.2 grayscale(1)';

    // desenha o video no canvas 

    contexto.drawImage(videoElemento,0,0, canvas.width, canvas.height)

    try{
        const {data:{text}}=await Tesseract.recognize(
            canvas,
            'por' // define o idioma
        );
        const textoFinal = text.trim();
        resultado.innerText=textoFinal.length > 0? textoFinal:"nao foi possivel identificao o texto"
    }catch(erro){
        resultado.innerText='erro no processamento', erro
    }
    finally{
        botaoScanear.disabled=false;
    }
}