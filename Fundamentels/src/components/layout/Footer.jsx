function Footer(){
	const year = new Date().getFullYear();
	return(
		<footer className="site-footer">
			<strong>Madi</strong>
			<p>learn, practice.Build</p>
			<small>&copy;{year} - All Rights Reserved</small>
		</footer>
	)
}
export default Footer;