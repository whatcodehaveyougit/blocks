/**
 * Reusable Header Component Template
 * This can be imported and used in other blocks or themes
 */

import React from 'react';

/**
 * Header Component
 * A responsive header with hardcoded navigation items
 * 
 * @param {Object} props - Component props
 * @param {string} props.className - Additional CSS classes
 * @param {Object} props.style - Inline styles
 * @param {boolean} props.isEditor - Whether this is being rendered in the editor
 * @returns {JSX.Element} Header component
 */
export const HeaderComponent = ({ 
	className = '', 
	style = {}, 
	isEditor = false 
}) => {
	const headerClasses = `custom-header-block ${className}`.trim();
	
	return (
		<header className={headerClasses} style={style}>
			<div className="header-top">
				<div className="header-top-content">
					<span className="about-text">about us</span>
				</div>
			</div>
			<div className="header-main">
				<div className="header-nav">
					<nav className="main-navigation">
						<a href="#about" className="nav-link">ABOUT US</a>
						<a href="#event" className="nav-link">YOUR EVENT</a>
						<a href="#testimonials" className="nav-link">KIND WORDS</a>
						<div className="logo-container">
							<svg className="logo" viewBox="0 0 200 60" fill="none" xmlns="http://www.w3.org/2000/svg">
								<path d="M20 50 L30 20 L40 50 M50 20 L60 50 M70 20 L80 50 M90 20 L100 50 M110 20 L120 50 M130 20 L140 50 M150 20 L160 50 M170 20 L180 50" stroke="white" strokeWidth="2" fill="none"/>
								<text x="100" y="35" textAnchor="middle" fill="white" fontSize="24" fontWeight="bold">77</text>
							</svg>
						</div>
						<a href="#faq" className="nav-link">FAQ</a>
						<a href="#media" className="nav-link">MEDIA</a>
						<a href="#contact" className="nav-link">GET IN TOUCH</a>
					</nav>
				</div>
			</div>
		</header>
	);
};

/**
 * Header Preview Component (for editor use)
 * A simplified version for the block editor
 */
export const HeaderPreview = ({ className = '', style = {} }) => {
	const previewClasses = `header-preview ${className}`.trim();
	
	return (
		<div className={previewClasses} style={style}>
			<div className="header-top">
				<div className="header-top-content">
					<span className="about-text">about us</span>
				</div>
			</div>
			<div className="header-main">
				<div className="header-nav">
					<nav className="main-navigation">
						<a href="#about" className="nav-link">ABOUT US</a>
						<a href="#event" className="nav-link">YOUR EVENT</a>
						<a href="#testimonials" className="nav-link">KIND WORDS</a>
						<div className="logo-container">
							<svg className="logo" viewBox="0 0 200 60" fill="none" xmlns="http://www.w3.org/2000/svg">
								<path d="M20 50 L30 20 L40 50 M50 20 L60 50 M70 20 L80 50 M90 20 L100 50 M110 20 L120 50 M130 20 L140 50 M150 20 L160 50 M170 20 L180 50" stroke="white" strokeWidth="2" fill="none"/>
								<text x="100" y="35" textAnchor="middle" fill="white" fontSize="24" fontWeight="bold">77</text>
							</svg>
						</div>
						<a href="#faq" className="nav-link">FAQ</a>
						<a href="#media" className="nav-link">MEDIA</a>
						<a href="#contact" className="nav-link">GET IN TOUCH</a>
					</nav>
				</div>
			</div>
		</div>
	);
};

export default HeaderComponent;
