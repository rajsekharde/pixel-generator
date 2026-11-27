widthInput = document.getElementById('widthInput')
heightInput = document.getElementById('heightInput')

async function renderMatrix() {
    const width = Number(widthInput.value);
    const height = Number(heightInput.value);

    const res = await fetch(`/matrix-bytes?width=${width}&height=${height}`);
    if (!res.ok) {
        console.error('Fetch failed:', res.status);
        return;
    }

    const resWidth = Number(res.headers.get('Width'));
    const resHeight = Number(res.headers.get('Height'));
    const buffer = await res.arrayBuffer();

    const canvas = document.getElementById('view');
    canvas.width = resWidth;
    canvas.height = resHeight;
    const ctx = canvas.getContext('2d');

    const pixels = new Uint8ClampedArray(buffer);
    const imgData = new ImageData(pixels, resWidth, resHeight);
    ctx.putImageData(imgData, 0, 0);

    widthInput.value = resWidth
    heightInput.value = resHeight
}

document.getElementById('renderBtn').addEventListener('click', renderMatrix);
renderMatrix();