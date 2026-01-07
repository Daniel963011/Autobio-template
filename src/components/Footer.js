/*function Footer() {
    return (
        <div className="copyright">
            <p>Made with love by Myself</p>
        </div>
    );
};

export default Footer;*/

 function Footer() {
    return (
      <footer className="bg-dark text-light text-center py-3 mt-5">
        <small>© {new Date().getFullYear()} — Made with ❤️ by Me</small>
      </footer>
    );
  }
  
  export default Footer;