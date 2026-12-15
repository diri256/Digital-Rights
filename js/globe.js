(() => {
  const globe = document.querySelector('.earth-routes');
  // Orthographic projection and curve heights used to draw compass-earth.webp.
  function project(lon, lat) {
    const rad = Math.PI / 180;
    const a = (lon - 26) * rad, b = lat * rad, tilt = 20 * rad;
    return [
      616 + 460 * Math.cos(b) * Math.sin(a),
      570 - 460 * (Math.sin(b)*Math.cos(tilt) - Math.cos(b)*Math.cos(a)*Math.sin(tilt))
    ];
  }
  function draw(parent, type, attributes) {
    const shape = document.createElementNS(globe.namespaceURI, type);
    for (const [key,value] of Object.entries(attributes)) shape.setAttribute(key,value);
    parent.append(shape);
    return shape;
  }
  const [u,v] = project(32.58,0.35);
  const routes = [[-1,52,170],[77,28,130],[3,6,90],[55,25,74],
    [18,-34,48],[31,30,66],[-17,14,85],[104,1,170]];
  routes.forEach(([lon,lat,bend],i) => {
    const [x,y] = project(lon,lat);
    const group = draw(globe,'g',{style:'--delay:'+(-i-0.5)+'s'});
    const curve = [u+(x-u)*0.85,Math.min(y,v)-bend];
    const inbound = i%2;
    const d = inbound ? 'M'+[x,y]+' Q'+curve+' '+[u,v] : 'M'+[u,v]+' Q'+curve+' '+[x,y];
    for (const layer of ['trail','spark']) draw(group,'path',{d,pathLength:100,class:layer});
    draw(group,'circle',{cx:inbound?u:x,cy:inbound?v:y,r:8});
  });
})();
