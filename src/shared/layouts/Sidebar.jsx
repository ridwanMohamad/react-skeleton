import '@/shared/layouts/Sidebar.css';

export const Sidebar = ({isOpen = false, setIsOpen}) => {
    console.log(isOpen);
    
  return (
    <aside className={`sidebar ${isOpen ? "show" : ""}`}>
        <div className="sidebar-header">
           <a class="logo" href="/" data-discover="true">MY APP</a>
           <div className="hamburger-container" onClick={() => setIsOpen(!isOpen)}>
              <div className={`hamburger ${isOpen ? "active" : ""}`}>
                <span></span>
                <span></span>
                <span></span>
              </div>
              </div>
        </div>
      <ul>
        <li><a href="#item1">Item 1</a></li>
        <li><a href="#item2">Item 2</a></li>
        <li><a href="#item3">Item 3</a></li>
      </ul>
    </aside>
  );
}