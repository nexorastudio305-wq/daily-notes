const memories=[
['memory-01.jpeg','Two silly souls, one beautiful story. I wouldn’t trade these little moments for anything.'],
['memory-02.jpeg','A night full of lights, music and a little coincidence that became the beginning of us.'],
['memory-03.jpeg','I could look at you a thousand times and still find something new to admire.'],
['memory-04.jpeg','Your smile makes even an ordinary moment worth remembering.'],
['memory-05.jpeg','We don’t need perfect pictures. Sometimes our funniest ones become our favourites.'],
['memory-06.jpeg','If I could pause one moment, it would be one where I get to sit beside you and watch the sky change.'],
['memory-07.jpeg','Some memories don’t need many words. Just you, me and a little time together.'],
['memory-08.jpeg','You make even the silliest moments feel special. That’s one of my favourite things about us.'],
['memory-09.jpeg','More laughter, more hugs, and more little adventures with you.'],
['memory-10.jpeg','At the end of the day, your hugs are one of my favourite places to be.'],
['memory-11.jpeg','It’s not about where we are. It’s about who I’m sitting beside.'],
['memory-12.jpeg','A little chaos, a lot of laughter, and a memory I want to keep.'],
['memory-13.jpeg','Here’s to all the moments we’ve made, and all the ones still waiting for us.']
];
const gallery=document.querySelector('#gallery');
memories.forEach(([src,caption],i)=>{const fig=document.createElement('figure');fig.className='memory';const img=document.createElement('img');img.src='assets/'+src;img.alt='A memory of Adarsh and Arti';img.loading='lazy';const cap=document.createElement('figcaption');cap.innerHTML='<small>MEMORY '+String(i+1).padStart(2,'0')+'</small><p>'+caption+'</p>';fig.append(img,cap);gallery.append(fig);});
const video=document.querySelector('.video-section video');
if(video && !('mediaSession' in navigator)){/* Native video controls remain available on all browsers. */}
