import {FaInstagram, FaLinkedin, FaGithub} from 'react-icons/fa';

function Footer() {
    return (
        <footer>
            <p>© 2025 Minha Empresa. Todos os direitos reservados.</p>
            <ul>
                <li><FaInstagram/></li>
                <li> <FaLinkedin/></li>
                <li> <FaGithub/> </li>
            </ul>
        </footer>
    )
}

export default Footer;