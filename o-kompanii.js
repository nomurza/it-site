function toggleMenu(){
    var m=document.getElementById('mobMenu');
    var b=document.getElementById('burger');
    var open=m.classList.toggle('open');
    if(b)b.setAttribute('aria-expanded',open?'true':'false');
  }
window.addEventListener('scroll',()=>{
  document.getElementById('scrollTop').classList.toggle('show',window.scrollY>400);
});

function triggerUpload(inputId){
  document.getElementById(inputId).click();
}

function handleUpload(inputId, previewId, wrapId, removeId){
  const input = document.getElementById(inputId);
  const preview = document.getElementById(previewId);
  const wrap = document.getElementById(wrapId);
  const removeBtn = document.getElementById(removeId);
  const file = input.files[0];
  if(!file) return;

  const reader = new FileReader();
  reader.onload = function(e){

    preview.innerHTML = '';
    const img = document.createElement('img');
    img.src = e.target.result;
    preview.appendChild(img);
    preview.classList.add('has-image');
    wrap.classList.add('has-img');
    removeBtn.style.display = 'inline-block';
  };
  reader.readAsDataURL(file);
}

function removeDoc(previewId, wrapId, removeId){
  const preview = document.getElementById(previewId);
  const wrap = document.getElementById(wrapId);
  const removeBtn = document.getElementById(removeId);

  const isFirst = previewId === 'doc1preview';
  preview.classList.remove('has-image');
  wrap.classList.remove('has-img');
  preview.innerHTML = `
    <span class="doc-preview-ico">${isFirst ? '📋' : '🎓'}</span>
    <span class="doc-preview-label">${isFirst ? 'Здесь будет скан лицензии' : 'Здесь будет обложка диплома'}</span>
    <span class="doc-preview-hint">Нажмите, чтобы загрузить изображение</span>
  `;
  removeBtn.style.display = 'none';
}
