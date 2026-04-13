document.addEventListener('DOMContentLoaded', function () {
	var toggleButton = document.querySelector('.mobile-nav-toggle');
	var mobilePanel = document.getElementById('mobileNavPanel');

	if (!toggleButton || !mobilePanel) {
		return;
	}

	function closeMobileMenu() {
		toggleButton.setAttribute('aria-expanded', 'false');
		mobilePanel.hidden = true;
		mobilePanel.classList.remove('is-open');
	}

	function openMobileMenu() {
		toggleButton.setAttribute('aria-expanded', 'true');
		mobilePanel.hidden = false;
		mobilePanel.classList.add('is-open');
	}

	toggleButton.addEventListener('click', function () {
		var isExpanded = toggleButton.getAttribute('aria-expanded') === 'true';

		if (isExpanded) {
			closeMobileMenu();
			return;
		}

		openMobileMenu();
	});

	document.addEventListener('click', function (event) {
		if (!mobilePanel.contains(event.target) && !toggleButton.contains(event.target)) {
			closeMobileMenu();
		}
	});

	window.addEventListener('resize', function () {
		if (window.innerWidth > 991) {
			closeMobileMenu();
		}
	});

	mobilePanel.querySelectorAll('a').forEach(function (link) {
		link.addEventListener('click', closeMobileMenu);
	});
});
