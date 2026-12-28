(function () {
    [...document.querySelectorAll('.control')].forEach((button) => {
        button.addEventListener('click', function () {
            document
                .querySelector('.active-btn')
                .classList.remove('active-btn');
            this.classList.add('active-btn');
            document.querySelector('.active').classList.remove('active');
            document.getElementById(button.dataset.id).classList.add('active');
        });
    });
    document.querySelector('.theme-btn').addEventListener('click', () => {
        document.body.classList.toggle('light-mode');
    });
    const closeCvMenus = (except) => {
        document.querySelectorAll('.cv-menu[open]').forEach((menu) => {
            if (menu !== except) menu.open = false;
        });
    };
    document.addEventListener('click', (e) => {
        closeCvMenus(e.target.closest('.cv-menu'));
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeCvMenus();
    });
})();
