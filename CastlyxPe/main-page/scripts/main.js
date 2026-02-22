document.addEventListener('DOMContentLoaded', function() {

    const copyBtn = document.getElementById('copy_btn');

    if(copyBtn) {

        copyBtn.addEventListener('click', function(e) {

            e.preventDefault();

            const ip = this.getAttribute('data-copypaste') || 'play.castlyx.fun';
            const copyText = this.querySelector('.copy_text');
            const originalText = copyText ? copyText.textContent : 'Скопировать IP';

            navigator.clipboard.writeText(ip).then(function() {

                if(copyText) {
                    copyText.textContent = 'Скопировано!';

                    setTimeout(function() {
                        copyText.textContent = originalText;
                    }, 2000);
                }
            });
        });
    }
});

document.addEventListener('DOMContentLoaded', function() {

    console.log('Скрипт запущен!');

    const moonButton = document.getElementById('moon_button');
    const sunButton = document.getElementById('sun_button');

    function activateButton(activeButton, inactiveButton) {

        activeButton.classList.add('active');
        inactiveButton.classList.remove('active');

        if(activeButton === moonButton) {
            localStorage.setItem('selectedTheme', 'moon');
        } else {
            localStorage.setItem('selectedTheme', 'sun');
        }
    }

    const savedTheme = localStorage.getItem('selectedTheme');

    if(savedTheme === 'moon') {
        activateButton(moonButton, sunButton);
    } else if(savedTheme === 'sun') {
        activateButton(sunButton, moonButton);
    } else {
        activateButton(sunButton, moonButton);
    }

    moonButton.addEventListener('click', function() {
        activateButton(moonButton, sunButton);
    });

    sunButton.addEventListener('click', function() {
        activateButton(sunButton, moonButton);
    });
});


document.addEventListener('DOMContentLoaded', function() {

    const bonusCards = document.querySelectorAll('.bonus_card');

    const rewards = [
        { text: 'Промокод', chance: 5, type: 'promocode' },
        { text: 'Пусто', chance: 95, type: 'empty' }
    ];

    function getRandomReward() {

        const random = Math.random() * 100;
        let cumulativeChance = 0;

        for(let reward of rewards) {
            cumulativeChance += reward.chance;

            if(random < cumulativeChance) {
                return reward;
            }
        }

        return rewards[0];
    }

    bonusCards.forEach(card => {

        card.addEventListener('click', function() {

            if(this.classList.contains('bonus_card_activated')) {
                return;
            }

            const reward = getRandomReward();

            this.classList.add('bonus_card_activated');

            if(reward.type === 'promocode') {
                this.classList.add('bonus_promocode');
            }

            const textElement = document.createElement('span');

            textElement.className.add('bonus_card-text');
            textElement.textContent = reward.text;

            const oldIcon = this.querySelector('.question_icon');

            if(oldIcon) {
                oldIcon.remove();
            }

            this.appendChild(textElement);
        });
    });
});