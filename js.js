    document.getElementById('toMain').addEventListener('click', ()=>{
      document.getElementById('cakePage').style.display = 'none';
      document.getElementById('mainPage').style.display = 'block';
      document.getElementById('boody').style.background = '#FFF8F2';
      makeBalloons(15);
      spawnConfetti(160);
    });

    const $ = (s) => document.querySelector(s);
    const modal = $('#welcomeModal');
    const openBtn = $('#openSurprise');
    const greet = $('#mainGreeting');
    const confettiCanvas = document.getElementById('conve');
    const balloonArea = document.getElementById('balloonArea');

    const birthdayName = 'Twin';
    greet.textContent = `🎉 Happy 18th Birthday ${birthdayName}! 🎉`;

    // Balloons 
    function makeBalloons(n=8){
      balloonArea.innerHTML = '';
      const colors = ['#FF6B9A','#FFB86B','#7DE3C7','#9AD1FF','#E6A9FF'];
      for(let i=0;i<n;i++){
        const b = document.createElement('div');
        b.className = 'balloon';
        const size = 60 + Math.random()*40;
        b.style.width = size+'px'; b.style.height = size*1.25+'px';
        b.style.left = Math.random()*100+'%';
        b.style.background = colors[Math.floor(Math.random()*colors.length)];
        b.style.bottom = '-20vh';
        b.style.opacity = 0;
        b.style.animation = `floatUp ${8+Math.random()*6}s linear forwards`;
        b.style.animationDelay = (Math.random()*1.2)+'s';
        balloonArea.appendChild(b);
      }
    }

    // Confetti 
    const ctx = confettiCanvas.getContext('2d');
    let W, H, confetti = [];
    function resize(){ W = confettiCanvas.width = window.innerWidth; H = confettiCanvas.height = window.innerHeight; }
    window.addEventListener('resize', resize); resize();

    function spawnConfetti(count=120){
      confetti = [];
      for(let i=0;i<count;i++){
        confetti.push({
          x:Math.random()*W,
          y:Math.random()*-H/2,
          r:Math.random()*6+4,
          dx:(Math.random()-0.5)*2,
          dy:Math.random()*3+2,
          color:["#FF6B9A","#FFB86B","#FFE36B","#9AD1FF","#7DE3C7"][Math.floor(Math.random()*5)],
          tilt:Math.random()*0.5
        });
      }
      runConfetti();
    }

    let confettiAnim;
    function runConfetti(){
      cancelAnimationFrame(confettiAnim);
      function frame(){
        ctx.clearRect(0,0,W,H);
        for(let p of confetti){
          p.x += p.dx; p.y += p.dy; p.tilt += 0.02;
          ctx.save();
          ctx.translate(p.x,p.y);
          ctx.rotate(Math.sin(p.tilt)/6);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.r/2,-p.r/2,p.r,p.r*0.6);
          ctx.restore();
        }
        confetti = confetti.filter(p => p.y < H+50);
        if(confetti.length>0) confettiAnim = requestAnimationFrame(frame);
      }
      frame();
    }

    document.addEventListener('keydown', (e)=>{ if(e.key==='Escape') modal.style.display='none'; });

    document.addEventListener('contextmenu', (e)=>{});
