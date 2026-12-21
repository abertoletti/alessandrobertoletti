// A small bell tower rises inside its scaffolding beside the Forma Urbis title.
// Returns a function that stops the construction and clears the scene.
function raiseBellTower(svg) {
  const SHAFT = 48; // metres, up to the cornice
  const TOP = 63; // metres, up to the tip of the spire
  const HALF = 7;
  const RING = 10;
  const LEVEL = 8;
  const BUILD = 4200;
  const DURATION = 5000;
  // Axonometric view: x points right, y away from the viewer, z up.
  const [ca, sa] = [Math.cos(-0.56), Math.sin(-0.56)];
  const project = (x, y, z) => [
    30 + (x * ca + y * sa) * 0.86,
    59 - ((y * ca - x * sa) * 0.42 + z * 0.906) * 0.86,
  ];
  const points = (list) =>
    list.map((p) => project(...p).map((n) => n.toFixed(2)).join()).join(" ");
  const clamp = (n) => Math.max(0, Math.min(1, n));
  const ease = (n) => n * n * (3 - 2 * n);
  const corners = [[-RING, RING], [-RING, -RING], [RING, -RING], [RING, RING]];

  // The two far sides are drawn before the masonry, the two near sides after it.
  const scaffold = (sides) => {
    let markup = "";
    for (const s of sides) {
      const [a, b] = [corners[s], corners[(s + 1) % 4]];
      const at = (f, z) => [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, z];
      for (let z = LEVEL, n = s; z <= SHAFT + 2; z += LEVEL, n++) {
        const brace = n % 2 ? [at(0, z - LEVEL), at(1, z)] : [at(1, z - LEVEL), at(0, z)];
        markup += `<g data-level="${z}"><polyline class="tower-deck" points="${points([at(0, z), at(1, z)])}"/><polyline points="${points(brace)}"/></g>`;
      }
      for (const f of [0, 0.5, 1]) markup += `<polyline data-pole="${at(f, 0).slice(0, 2)}"/>`;
    }
    return markup;
  };
  const opening = (side, u, z0, z1) =>
    `<polyline data-level="${z1}" class="tower-opening" points="${points(
      [z0, z1].map((z) => (side ? [-HALF, u, z] : [u, -HALF, z])),
    )}"/>`;
  svg.innerHTML =
    `<path class="tower-ground" d="M4 62.5h56"/><g class="tower-scaffold">${scaffold([2, 3])}</g>` +
    '<polygon class="tower-side"/><polygon class="tower-front"/><polygon class="tower-side"/><polygon class="tower-front"/><polygon class="tower-inside"/>' +
    [0, 1].map((side) => [-3, 3].map((u) => opening(side, u, 34, 42)).join("") + opening(side, 0, 16, 21)).join("") +
    `<g class="tower-scaffold">${scaffold([0, 1])}</g><g class="tower-crane"><path d="M0 0V-7L11-10"/><path class="tower-rope"/><rect x="9" width="4" height="3"/></g>`;

  const [side, front, spireSide, spireFront, inside] = svg.querySelectorAll("polygon");
  const levels = [...svg.querySelectorAll("[data-level]")];
  const poles = [...svg.querySelectorAll("[data-pole]")];
  const crane = svg.querySelector(".tower-crane");
  const rope = svg.querySelector(".tower-rope");
  const block = svg.querySelector("rect");
  const show = (node, visible) => {
    node.style.display = visible ? "" : "none";
  };

  function render(time) {
    const built = clamp((time - 250) / (BUILD - 250));
    const height = built * TOP;
    const wall = Math.min(height, SHAFT);
    const h = HALF;
    const r = h * (1 - clamp((height - SHAFT) / (TOP - SHAFT)));
    const cut = Math.max(wall, height);
    side.setAttribute("points", points([[-h, h, 0], [-h, -h, 0], [-h, -h, wall], [-h, h, wall]]));
    front.setAttribute("points", points([[-h, -h, 0], [h, -h, 0], [h, -h, wall], [-h, -h, wall]]));
    spireSide.setAttribute("points", points([[-h, h, wall], [-h, -h, wall], [-r, -r, cut], [-r, r, cut]]));
    spireFront.setAttribute("points", points([[-h, -h, wall], [h, -h, wall], [r, -r, cut], [-r, -r, cut]]));
    inside.setAttribute("points", points([[-r, -r, cut], [r, -r, cut], [r, r, cut], [-r, r, cut]]));

    // Scaffolding leads the walls, then comes down once the spire is closed.
    const reach =
      Math.min(height + 7, SHAFT + 6) *
      ease(clamp(time / 350)) *
      (1 - ease(clamp((time - BUILD) / (DURATION - BUILD))));
    for (const node of levels) {
      const z = Number(node.dataset.level);
      show(node, z <= (node.matches(".tower-opening") ? wall : reach));
    }
    for (const pole of poles) {
      const [x, y] = pole.dataset.pole.split(",").map(Number);
      show(pole, reach > 0.5);
      pole.setAttribute("points", points([[x, y, 0], [x, y, reach]]));
    }
    show(crane, built > 0 && height < SHAFT);
    const [x, y] = project(0, 0, wall);
    const lift = ease(clamp(((time / 900) % 1) / 0.85));
    const hook = (60 - y) * (1 - lift) - 5 * lift;
    crane.setAttribute("transform", `translate(${x.toFixed(2)} ${y.toFixed(2)})`);
    rope.setAttribute("d", `M11-10V${hook.toFixed(2)}`);
    block.setAttribute("y", hook.toFixed(2));
  }

  svg.classList.remove("tower-complete");
  let frame = 0;
  let elapsed = 0;
  let previous = performance.now();
  render(0);
  frame = requestAnimationFrame(function tick(now) {
    // Hidden tabs pause the frames. Resume from the same point.
    elapsed += Math.min(100, Math.max(0, now - previous));
    previous = now;
    render(Math.min(elapsed, DURATION));
    if (elapsed < DURATION) frame = requestAnimationFrame(tick);
    else svg.classList.add("tower-complete");
  });
  return () => {
    cancelAnimationFrame(frame);
    svg.replaceChildren();
  };
}
