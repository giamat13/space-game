// "Similar games" on the main menu, picked automatically by giamat13.com. Hidden when the request fails.
const box = document.getElementById('more-games');
fetch('https://giamat13.com/api/more?project=space-game')
    .then(r => (r.ok ? r.json() : []))
    .then(games => {
        for (const g of games.slice(0, 3)) {
            const card = Object.assign(document.createElement('a'), { className: 'more-card', href: g.url, target: '_blank', rel: 'noopener' });
            if (g.image) card.append(Object.assign(document.createElement('img'), { src: g.image, alt: '', loading: 'lazy' }));
            card.append(Object.assign(document.createElement('span'), { textContent: g.title, dir: 'auto' }));
            box.lastElementChild.append(card);
        }
        box.hidden = !box.lastElementChild.childElementCount;
    })
    .catch(() => {});
