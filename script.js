 // Create floating hearts
      function createHearts() {
        const container = document.getElementById("heartsContainer");
        const heartSymbols = ["♥", "♡", "❤"];

        for (let i = 0; i < 20; i++) {
          const heart = document.createElement("div");
          heart.className = "heart";
          heart.textContent =
            heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
          heart.style.left = Math.random() * 100 + "%";
          heart.style.animationDelay = Math.random() * 15 + "s";
          heart.style.animationDuration = 15 + Math.random() * 10 + "s";
          heart.style.fontSize = 15 + Math.random() * 15 + "px";
          container.appendChild(heart);
        }
      }

      // Typewriter effect
      function typeWriter(element, text, speed = 50) {
        let i = 0;
        const cursor = document.createElement("span");
        cursor.className = "typing-cursor";
        element.appendChild(cursor);

        function type() {
          if (i < text.length) {
            element.insertBefore(
              document.createTextNode(text.charAt(i)),
              cursor,
            );
            i++;
            setTimeout(type, speed);
          } else {
            // Remove cursor after typing is complete
            setTimeout(() => {
              cursor.remove();
            }, 1000);
          }
        }

        type();
      }

      // Envelope interaction
      const envelope = document.getElementById("envelope");
      const message = document.getElementById("message");

      const fullMessage = `Babyyyy I just want to say how truly grateful I am for you, and for the kind of person  that you are. I feel so blessed to have someone as amazing as you in my life, and I'll never stop appreciating you.

You are beautiful in ways that go far beyond what anyone can see, and every day I am reminded of how lucky I am that I get to love you and be loved by you. I admire your heart your kindness and the way you move through life with so much warmth and sincerity. You make everything feel lighter and more meaningful just by being yourself.

Murag naa kay sariling glow that makes even ordinary moments feel special and I find myself smiling just thinking about you. You are pretty not only in the way you look but in the way you care, the way you understand, the way you perceive things and the way think. 

Being with you makes love feel so comforting and natural. There is no pressure, no pretending just comfort and honesty. For the longest time I thought love was supposed to be complicated, but with you it feels effortlessly real. I appreciate how easy it feels to be around you and how loving you feels like something I was always meant to do.

usa ka sa mga tao nga nagremind nako everyday nga life is truly worth living. I thank God you exist, for the first time I am finally me with someone, not just someone but someone I truly care for, and in just 3 months you have made such a huge impact in my life and now, I can no longer imagine my life without you in it.

I will always cherish and appreciate you for being the incredible person that you are, dont ever change for anyone. You are perfect just the way you are.

Thankyou for being you, and for letting me be a part of your life.

Happy Hearts day Fio.`;

      let hasOpened = false;

      envelope.addEventListener("click", function () {
        if (!hasOpened) {
          hasOpened = true;
          envelope.classList.add("opened");

          // Start typing after letter animation completes
          setTimeout(() => {
            typeWriter(message, fullMessage, 30);
          }, 2000);
        }
      });

      // Initialize
      createHearts();