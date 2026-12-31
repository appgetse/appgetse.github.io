// Demonstração da leitura: o mesmo ciclo do aplicativo, com um exemplo de quatro versículos.
{
  const verses = [
    [31, 'Não andem, pois, ansiosos, dizendo: “Que comeremos?” Ou “Que beberemos?” Ou “Com que nos vestiremos?”'],
    [32, 'Porque todas essas coisas os gentios buscam; pois vosso Pai celestial sabe que necessitais todas essas coisas.'],
    [33, 'Mas buscai primeiramente o reino de Deus e sua justiça, e todas essas coisas vos serão acrescentadas.'],
    [34, 'Não andeis, pois, ansiosos pelo dia de amanhã, porque o amanhã se preocupará consigo mesmo. Basta a cada dia o seu mal.'],
  ];
  const $ = id => document.getElementById(id);
  const next = $('next'), label = $('next-label'), box = $('verse-box'), status = $('demo-status');
  const apps = [...$('apps').children], leaves = [...document.querySelectorAll('.demo-branch .leaf')];
  const icons = apps.map(b => b.querySelector('path').getAttribute('d'));
  const lock = 'M6 10.500h12v9H6zM8.500 10.500V8a3.500 3.500 0 0 1 7 0v2.500M12 14v2.500';
  const READ_MS = 4500;
  const minutes = n => n === 1 ? '1 minuto' : `${n} minutos`;
  let read = 0, state = 'idle'; // idle, reading, ready, done

  const paint = () => {
    const free = read === verses.length;
    $('clock').textContent = free ? 'Meta cumprida' : `${read} min`;
    $('bar').style.width = `${read / verses.length * 100}%`;
    leaves.forEach((leaf, i) => leaf.classList.toggle('lit', i < read * leaves.length / verses.length));
    apps.forEach((b, i) => {
      b.classList.toggle('free', free);
      b.classList.remove('on');
      b.querySelector('path').setAttribute('d', free ? icons[i] : lock);
      b.setAttribute('aria-label', `${b.textContent.trim()}, ${free ? 'liberado' : 'bloqueado'}`);
    });
  };
  const show = (num, text) => {
    box.classList.add('out');
    setTimeout(() => { $('num').textContent = num; $('verse').textContent = text; box.classList.remove('out'); }, 220);
  };
  const start = () => {
    state = 'reading';
    next.style.setProperty('--t', `${READ_MS}ms`);
    next.classList.add('reading');
    next.setAttribute('aria-disabled', 'true');
    label.textContent = 'Lendo…';
    setTimeout(() => {
      state = 'ready';
      next.classList.remove('reading');
      next.removeAttribute('aria-disabled');
      label.textContent = 'Próximo';
    }, READ_MS);
  };

  next.addEventListener('click', () => {
    if (state === 'reading') return;
    if (state === 'idle') {
      status.textContent = 'Leia com calma. Quando o botão encher, o versículo vira tempo.';
      return start();
    }
    if (state === 'done') {
      read = 0; state = 'idle'; paint(); show(...verses[0]);
      label.textContent = 'Começar a ler';
      status.textContent = 'Os quatro aplicativos estão bloqueados. Comece a ler para ganhar tempo.';
      return;
    }
    read++; paint();
    if (read < verses.length) {
      status.textContent = `Você ganhou ${minutes(read)}. Já dá para usar, ou continue até a meta.`;
      show(...verses[read]);
      start();
    } else {
      state = 'done';
      status.textContent = 'Meta de hoje cumprida. Seus aplicativos estão livres até a meia-noite.';
      show('4', 'versículos lidos. Amanhã a gente continua.');
      label.textContent = 'Ler de novo';
    }
  });
  apps.forEach(b => b.addEventListener('click', () => {
    const name = b.textContent.trim();
    apps.forEach(x => x.classList.toggle('on', x === b));
    status.textContent = read === verses.length ? `${name}: liberado até a meia-noite.`
      : read ? `${name}: bloqueado, mas você já tem ${minutes(read)} para usar quando quiser.`
      : `${name}: bloqueado. Primeiro, o Reino. Leia um versículo para ganhar tempo.`;
  }));
  paint();
}
