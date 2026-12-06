
    // LOGIN AND SIGNUP PAGE

    const loginForm = document.querySelector("#loginForm");
    const signupForm = document.querySelector("#signupForm");

    const showLogin = document.querySelector("#showLogin");
    const showSignup = document.querySelector("#showSignup");

    const switchToSignup = document.querySelector("#switchToSignup");
    const switchToLogin = document.querySelector("#switchToLogin");

    function openLogin() {
        if (!loginForm || !signupForm) return;

        loginForm.classList.remove("hidden");
        signupForm.classList.add("hidden");
        loginForm.setAttribute("aria-hidden", "false");
        signupForm.setAttribute("aria-hidden", "true");
        document.querySelector("#loginEmail").focus();

        if (showLogin) showLogin.classList.add("active");
        if (showSignup) showSignup.classList.remove("active");
        if (showLogin) showLogin.setAttribute("aria-selected", "true");
        if (showSignup) showSignup.setAttribute("aria-selected", "false");
    }

    function openSignup() {
        if (!loginForm || !signupForm) return;

        signupForm.classList.remove("hidden");
        loginForm.classList.add("hidden");
        signupForm.setAttribute("aria-hidden", "false");
        loginForm.setAttribute("aria-hidden", "true");
        document.querySelector("#signupName").focus();

        if (showSignup) showSignup.classList.add("active");
        if (showLogin) showLogin.classList.remove("active");
        if (showSignup) showSignup.setAttribute("aria-selected", "true");
        if (showLogin) showLogin.setAttribute("aria-selected", "false");
    }

    if (showLogin) {
        showLogin.addEventListener("click", openLogin);
    }

    if (showSignup) {
        showSignup.addEventListener("click", openSignup);
    }

    if (switchToSignup) {
        switchToSignup.addEventListener("click", function(event) {
            event.preventDefault();
            openSignup();
        });
    }

    if (switchToLogin) {
        switchToLogin.addEventListener("click", function(event) {
            event.preventDefault();
            openLogin();
        });
    }

    // LOGIN FORM DEMO
    if (loginForm) {
        loginForm.addEventListener("submit", function(event) {
            event.preventDefault();

            if (!loginForm.checkValidity()) {
                loginForm.reportValidity();
                return;
            }

            document.querySelector("#loginMessage").textContent =
                "Login form validated. Connect a secure backend to sign in.";

        });
    }

    // SIGNUP FORM DEMO
    if (signupForm) {
        signupForm.addEventListener("submit", function(event) {
            event.preventDefault();

            if (!signupForm.checkValidity()) {
                signupForm.reportValidity();
                return;
            }

            const password =
                document.querySelector("#signupPassword").value;

            const confirmPassword =
                document.querySelector("#confirmPassword").value;

            const message =
                document.querySelector("#signupMessage");

            if (password !== confirmPassword) {
                message.textContent = "Passwords do not match!";
                document.querySelector("#confirmPassword").setCustomValidity(
                    "Passwords do not match."
                );
                return;
            }

            document.querySelector("#confirmPassword").setCustomValidity("");
            message.textContent =
                "Form validated! Connect a secure backend to create your account.";

            signupForm.reset();
        });

        const confirmPasswordInput =
            document.querySelector("#confirmPassword");

        if (confirmPasswordInput) {
            confirmPasswordInput.addEventListener("input", function() {
                confirmPasswordInput.setCustomValidity("");
            });
        }
    }
