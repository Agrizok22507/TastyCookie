function tastyCookieCreateMenu() {
    const toggleButton = document.createElement('button');
    const mainMenu = document.createElement('div');
    const menuTitleSection = document.createElement('section');
    const menuTitle = document.createElement('span');
    const cookieInputSection = document.createElement('section');
    const cookieInput = document.createElement('input');
    const buttonsSection = document.createElement('section');
    const applyButton = document.createElement('button');
    const clearButton = document.createElement('button');
    const showButton = document.createElement('button');

    menuTitle.innerText = 'TastyCookie';
    toggleButton.innerText = 'TC';
    cookieInput.placeholder = 'Cookies...';
    applyButton.innerText = 'Apply';
    clearButton.innerText = 'Clear';
    showButton.innerText = 'Show';

    mainMenu.id = 'tastyCookieMainMenu';
    cookieInput.id = 'tastyCookieCookieInput';

    menuTitle.style.cssText = 'font-size: 35px; color: #ffffff; margin: 5px;';
    toggleButton.style.cssText = 'font-size: 35px; padding: 5px; margin: 5px; border: solid 3px #71a832; border-radius: 7px; box-shadow: 5px 5px #000000; z-index: 99999999999999999; position: fixed; top: 1%; right: 50%; opacity: 0.5;';
    mainMenu.style.cssText = 'display: none; background: #141414; border: solid 3px #71a832; border-radius: 7px; box-shadow: 5px 5px #000000; padding: 5px; z-index: 99999999999999999; position: fixed; top: 40%; right: 40%; opacity: 0.5;';
    cookieInput.style.cssText = 'background:rgb(37, 37, 37); border: solid 3px #71a832; border-radius: 7px; box-shadow: 5px 5px #000000; color: #ffffff; font-size: 35px; padding: 5px; margin: 5px;';
    applyButton.style.cssText = 'font-size: 35px; padding: 5px; margin: 5px; border: solid 3px #71a832; border-radius: 7px; box-shadow: 5px 5px #000000;';
    clearButton.style.cssText = 'font-size: 35px; padding: 5px; margin: 5px; border: solid 3px #71a832; border-radius: 7px; box-shadow: 5px 5px #000000;';
    showButton.style.cssText = 'font-size: 35px; padding: 5px; margin: 5px; border: solid 3px #71a832; border-radius: 7px; box-shadow: 5px 5px #000000;';

    toggleButton.onclick=()=>{
        if (document.getElementById('tastyCookieMainMenu').style.display !== 'none') {
            document.getElementById('tastyCookieMainMenu').style.display = 'none';
        } else {
            document.getElementById('tastyCookieMainMenu').style.display = 'block';
        }
    };
    applyButton.onclick=()=>{
        var cookies = document.cookie.split(";");

        for (var i = 0; i < cookies.length; i++) {
            var cookie = cookies[i];
            var eqPos = cookie.indexOf("=");
            var name = eqPos > -1 ? cookie.substr(0, eqPos).trim() : cookie.trim();
            
            document.cookie = name + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";
        }

        document.cookie = document.getElementById('tastyCookieCookieInput').value + ";path=/";
        alert("Cookies have been successfully changed");
    };
    clearButton.onclick=()=>{
        document.getElementById('tastyCookieCookieInput').value = '';
    }
    showButton.onclick=()=>{
        alert(`Cookies:\n\n${document.cookie}`)
    }

    menuTitleSection.appendChild(menuTitle);
    cookieInputSection.appendChild(cookieInput);
    buttonsSection.appendChild(applyButton);
    buttonsSection.appendChild(clearButton);
    buttonsSection.appendChild(showButton);

    mainMenu.appendChild(menuTitleSection);
    mainMenu.appendChild(cookieInputSection);
    mainMenu.appendChild(buttonsSection);

    document.body.appendChild(mainMenu);
    document.body.appendChild(toggleButton);
}

tastyCookieCreateMenu();
