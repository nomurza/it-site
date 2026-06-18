function toggleMenu(){
    var m=document.getElementById('mobMenu');
    var b=document.getElementById('burger');
    var open=m.classList.toggle('open');
    if(b)b.setAttribute('aria-expanded',open?'true':'false');
  }

  window.addEventListener('scroll', () => {
    document.getElementById('scrollTop').classList.toggle('show', window.scrollY > 400);
  });

  function setMap(label, src, el) {
    document.querySelectorAll('.addr-item').forEach(a => a.classList.remove('active'));
    el.classList.add('active');
    document.getElementById('mapLabel').textContent = '📍 ' + label;
    document.getElementById('mapFrame').src = src;
  }

  async function submitForm(e){
    if(e&&e.preventDefault)e.preventDefault();
    var cs=document.getElementById('fconsent'); if(cs&&!cs.checked){cs.focus();return;}
    const phoneEl = document.getElementById('fphone');
    const phone = phoneEl.value.trim();
    const btn = document.querySelector('.form-submit');

    if (!phone) {
      phoneEl.style.borderColor = '#e55';
      phoneEl.focus();
      return;
    }

    btn.disabled = true;
    btn.textContent = 'Отправляем...';

    const params = {
      name:    document.getElementById('fname').value || 'Не указано',
      phone:   phone,
      email:   document.getElementById('femail').value || 'Не указан',
      course:  document.getElementById('fcourse').value || 'Не выбран',
      format:  document.getElementById('fformat').value || 'Не выбран',
      comment: document.getElementById('fcomment').value || 'Нет'
    };

    try {
      const _r = await fetch('https://dum-omsk.ru/zayavka/mail.php', { method:'POST', headers:{'Content-Type':'application/x-www-form-urlencoded'}, body:new URLSearchParams(Object.assign({page:location.pathname||'/'},params)).toString() });
      let _d=null; try{ _d=await _r.json(); }catch(_e){}
      if(!_r.ok || !_d || !_d.ok) throw new Error((_d&&_d.error)||('HTTP '+_r.status));
      document.getElementById('formContent').style.display = 'none';
      document.getElementById('formSuccess').classList.add('show');
    } catch (err) {
      showFormError('Ошибка отправки. Позвоните нам: 8(3812) 90-10-40');
      console.error(err);
    } finally {
      btn.disabled = false;
      btn.textContent = 'Отправить заявку →';
    }
  }

  function showFormError(msg) {
    let errEl = document.getElementById('formError');
    if (!errEl) {
      errEl = document.createElement('div');
      errEl.id = 'formError';
      errEl.style.cssText = 'margin-top:12px;padding:14px 16px;background:rgba(229,85,85,.15);border:1.5px solid rgba(229,85,85,.4);border-radius:10px;color:#ffaaaa;font-size:13px;line-height:1.5';
      document.querySelector('.form-submit').after(errEl);
    }
    errEl.textContent = '⚠️ ' + msg;
    errEl.style.display = 'block';
  }

  function resetForm() {
    document.getElementById('formContent').style.display = 'block';
    document.getElementById('formSuccess').classList.remove('show');
    ['fphone','fname','femail','fcomment'].forEach(id => document.getElementById(id).value = '');
    document.getElementById('fcourse').value = '';
    document.getElementById('fformat').value = '';
    const errEl = document.getElementById('formError');
    if (errEl) errEl.style.display = 'none';
  }
