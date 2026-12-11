import './navbar.css';
import { useActiveSection } from '../../hooks/useActiveSection';

const Navbar = () => {
    const activeSection = useActiveSection(['about','experience','projects']);
    return (
        <nav className='navbar'>
            <ul>
                <li>
                    <a className={activeSection == 'about' ? 'selected' : ''} href="/#about">
                        <span></span>
                        <span>Обо мне</span>
                    </a> 
                </li>
                <li>
                    <a className={activeSection == 'experience' ? 'selected' : ''} href="/#experience">
                        <span></span>
                        <span>Опыт работы</span>
                    </a>
                </li>
                <li>
                    <a className={activeSection == 'projects' ? 'selected' : ''} href="/#projects">
                        <span></span>
                        <span>Проекты</span>
                    </a>
                </li>
            </ul>
        </nav>
    )
}

export default Navbar;