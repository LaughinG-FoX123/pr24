import { Link, NavLink } from "react-router"

export default function Header() {
    return (
        <header>
            <nav>
                <ul>
                    <li>
                        <NavLink to='/'>Главная</NavLink>
                    </li>
                    <li>
                        <NavLink to='/about'>О нас</NavLink>
                    </li>
                    <li>
                        <NavLink to='/contacts'>Контакты</NavLink>
                    </li>
                </ul>
            </nav>

        </header>
    )
}