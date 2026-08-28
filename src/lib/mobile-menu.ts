const mobileMenuEl = () => {
	return document.getElementById("mobile-menu") as HTMLElement
}
const backdropEl = () => {
	return document.getElementById("backdrop") as HTMLElement
}

const show = () => {
	mobileMenuEl().classList.remove("-left-full")
	mobileMenuEl().classList.add("left-0")
	backdropEl().classList.remove("opacity-0", "pointer-events-none")
	backdropEl().classList.add("opacity-50")
}

const hide = () => {
	mobileMenuEl().classList.add("-left-full")
	mobileMenuEl().classList.remove("left-0")
	backdropEl().classList.remove("opacity-50")
	backdropEl().classList.add("opacity-0", "pointer-events-none")
}

export const mobileMenu = {
	show,
	hide,
	mobileMenuEl,
	backdropEl,
}
