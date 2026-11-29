const memories = [
  ["memory-01.jpeg", "Two people, one pair of ridiculous vibes. Being silly with you is one of my favourite things. ❤️"],
  ["memory-02.jpeg", "A little spin, a little dance, and the beginning of a memory I'll always want to keep."],
  ["memory-03.jpeg", "I could look at this face a thousand times and still find a new reason to fall for you."],
  ["memory-04.jpeg", "That little smile and those peace signs… you make even the simplest moments unforgettable."],
  ["memory-05.jpeg", "This is what happens when we're together: absolutely no seriousness, just two happy idiots. 😂"],
  ["memory-06.jpeg", "The sky was beautiful, but sharing that quiet moment beside you made it even more special."],
  ["memory-07.jpeg", "I love these little moments with you, when nothing else matters and it's just us."],
  ["memory-08.jpeg", "Apparently, being your personal footrest is also part of my love story. Anything for you, boss. 😂❤️"],
  ["memory-09.jpeg", "Even when you're bullying me, somehow I'm still the happiest person around you. 😂❤️"]
];

const gallery = document.querySelector('#gallery');

if (gallery) {
  gallery.innerHTML = '';
  memories.forEach(([src, caption], i) => {
    const fig = document.createElement('figure');
    fig.className = 'memory';

    const img = document.createElement('img');
    img.src = 'assets/' + src;
    img.alt = `Memory ${i + 1} of Adarsh and Arti`;
    img.loading = 'lazy';

    const cap = document.createElement('figcaption');
    const label = document.createElement('small');
    label.textContent = 'MEMORY ' + String(i + 1).padStart(2, '0');

    const message = document.createElement('p');
    message.textContent = caption;

    cap.append(label, message);
    fig.append(img, cap);
    gallery.append(fig);
  });
}

const video = document.querySelector('.video-section video');
if (video && !('mediaSession' in navigator)) {
  /* Native video controls remain available on all browsers. */
}
