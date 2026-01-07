/*function Intro1() {
        return (
            <div className="blog-post-intro">
                <h2>I've become a React developer!</h2>
                <div>
                    <p>I've completed the React Basics course and I'm happy to announce that I'm now a Junior React Developer!</p>
                    <p className="link">Read more...</p>
                </div>
            </div>
        );
    };
    
    export default Intro1;*/

function Intro1() {
        return (
          <div className="card h-100 shadow-sm">
            <div className="card-body">
              <h5 className="card-title">My STEM Lab Inventory System</h5>
              <p className="card-text">
                I finished the React Basics course — and I’m officially a junior React developer!
              </p>
              <a className="btn btn-outline-primary btn-sm" href="#">
                Read more
              </a>
            </div>
          </div>
        );
      }
      export default Intro1;