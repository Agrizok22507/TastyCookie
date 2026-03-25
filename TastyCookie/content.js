function tastyCookieCreateMenu() {
    const toggleButton = document.createElement('button');
    const mainMenu = document.createElement('div');
    const menuTitleSection = document.createElement('section');
    const menuTitle = document.createElement('span');
    const cookieInputSection = document.createElement('section');
    const cookieInput = document.createElement('input');
    const applyButtonSection = document.createElement('section');
    const applyButton = document.createElement('button');

    menuTitle.innerText = 'TastyCookie';
    toggleButton.innerText = 'TC';
    cookieInput.placeholder = 'Cookies...';
    applyButton.innerText = 'Apply';

    mainMenu.id = 'tastyCookieMainMenu';
    cookieInput.id = 'tastyCookieCookieInput';

    menuTitle.style.cssText = 'font-size: 35px; color: #ffffff; margin: 5px;';
    toggleButton.style.cssText = 'font-size: 35px; padding: 5px; margin: 5px; border: solid 3px #71a832; border-radius: 7px; box-shadow: 5px 5px #000000; z-index: 99999999999999999; position: fixed; top: 1%; right: 50%; opacity: 0.5;';
    mainMenu.style.cssText = 'display: none; background: #141414; border: solid 3px #71a832; border-radius: 7px; box-shadow: 5px 5px #000000; padding: 5px; z-index: 99999999999999999; position: fixed; top: 40%; right: 40%; opacity: 0.5;';
    cookieInput.style.cssText = 'background:rgb(37, 37, 37); border: solid 3px #71a832; border-radius: 7px; box-shadow: 5px 5px #000000; color: #ffffff; font-size: 35px; padding: 5px; margin: 5px;';
    applyButton.style.cssText = 'font-size: 35px; padding: 5px; margin: 5px; border: solid 3px #71a832; border-radius: 7px; box-shadow: 5px 5px #000000;';

    toggleButton.onclick=()=>{
        if (document.getElementById('tastyCookieMainMenu').style.display !== 'none') {
            document.getElementById('tastyCookieMainMenu').style.display = 'none';
        } else {
            document.getElementById('tastyCookieMainMenu').style.display = 'block';
        }
    };
    applyButton.onclick=()=>{
        document.cookie = document.getElementById('tastyCookieCookieInput').value;
        alert("Cookies have been successfully changed");
    };

    menuTitleSection.appendChild(menuTitle);
    cookieInputSection.appendChild(cookieInput);
    applyButtonSection.appendChild(applyButton);

    mainMenu.appendChild(menuTitleSection);
    mainMenu.appendChild(cookieInputSection);
    mainMenu.appendChild(applyButtonSection);

    document.body.appendChild(mainMenu);
    document.body.appendChild(toggleButton);
}

tastyCookieCreateMenu();
