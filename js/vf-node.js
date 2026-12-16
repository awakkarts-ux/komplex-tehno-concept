(() => {
  const root = document.querySelector('.vfn');
  const map = root.querySelector('.vfn-map div');
  const types = [
    ['heat','Комплектный теплосчётчик','В комплект входят вычислитель, расходомеры и датчики температуры. Их поверяют вместе по методике для конкретной модели.'],
    ['calc','Тепловычислитель','Получает показания расходомеров и датчиков температуры. По этим данным рассчитывает количество тепловой энергии.'],
    ['flow','Расходомеры','Измеряют расход теплоносителя на подающем и обратном трубопроводах. На схеме отмечены оба прибора.'],
    ['temp','Термопреобразователи','Измеряют температуру воды на подаче и обратке. Разницу температур вычислитель учитывает при расчёте тепла.']
  ];
  const options = types.map(([,name], i) => {
    const b = document.createElement('button');
    b.innerHTML = '<small>0'+(i+1)+'</small>'+name;
    root.querySelector('.vfn-options').append(b);
    return b;
  });
  const targets = [[1,594,256,180,178],[2,598,134,184,106],[2,498,534,184,106],[3,201,104,68,130],[3,201,504,68,130]].map(([i,x,y,w,h])=>{
    const b = document.createElement('button');
    b.style.cssText = 'left:'+x/13.2+'%;top:'+(y-84)/6.16+'%;width:'+w/13.2+'%;height:'+h/6.16+'%';
    b.setAttribute('aria-label',types[i][1]);
    map.append(b);
    return [b,i];
  });
  function select(index){
    options.forEach((b,i)=>b.setAttribute('aria-pressed',String(index===i)));
    targets.forEach(([b,i])=>b.classList.toggle('selected',!index||index===i));
    root.querySelector('.vfn-info p').textContent=types[index][2];
    root.querySelector('a').href='poverka-catalog.html?type='+types[index][0];
  }
  [...options.map((b,i)=>[b,i]),...targets].forEach(([b,i])=>{
    for(const event of ['mouseenter','focus','click']) b.addEventListener(event,()=>select(i));
  });
  select(0);
})();
