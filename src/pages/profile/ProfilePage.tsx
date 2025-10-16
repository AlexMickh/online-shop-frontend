import './ProfilePage.css';

const ProfileIcon = '/avatar.svg';
const BellIcon = '/bell.svg';
const ArrowIcon = '/arrow.svg';
const QrCodeIcon = '/qr-code.svg';
const FurCoatIcon = '/fur-coat.svg';
const EarringsIcon = '/earrings.svg';
const BearIcon = '/bear.svg';
const AzovLogo = '/Azov.svg'

function ProfilePage() {
  const handleProfileClick = () => {
    console.log('Profile clicked');
  };

  const handleBellClick = () => {
    console.log('Bell clicked');
  };

  const handleArrowClick = () => {
    console.log('Arrow clicked');
  };

  const handleLightClick = () => {
    console.log('Light button clicked');
  };

  const handleTopUpClick = () => {
    console.log('Top up button clicked');
  };

  const handleQrCodeClick = () => {
    console.log('QR Code clicked');
  };

  const handleOrderClick = () => {
    console.log('Order clicked');
  };

  const handleMenuClick = (menuItem: string) => {
    console.log(`${menuItem} clicked`);
  };

  return (
    <div className="app">
      <header className="profile-header">
        <div className="header-content">
          <div className="header-left">
            <img 
              src={ProfileIcon} 
              alt="Profile" 
              className="profile-icon" 
              onClick={handleProfileClick}
            />
            <div className="user-info">
              <span className="username">Ангира</span>
              <span className="user-settings">Данные и настройки</span>
            </div>
          </div>
          
          <div className="header-center">
            <img src={AzovLogo} alt="Azov" className="azov-logo" />
          </div>
          
          <div className="header-right">
            <img 
              src={BellIcon} 
              alt="Notifications" 
              className="bell-icon" 
              onClick={handleBellClick}
            />
          </div>
        </div>
      </header>

      <main className="profile-main-content">
        <div className="rectangle-big">
          <button className="big-button light-button" onClick={handleLightClick}>
            <span className="button-text">Light</span>
          </button>
          
          <div className="discount-card">
            <span className="discount-text">
              Скидка &gt; <span className="discount-percent">до 40%</span>
            </span>
          </div>
          
          <div className="promo-card">
            <span className="promo-text">Оплата при получении до 350 000₽</span>
          </div>
        </div>

        <div className="bank-cards">
          <div className="bank-card medium-rectangle">
            <div className="card-header">
              <span className="amount">11307₽</span>
              <img 
                src={ArrowIcon} 
                alt="Arrow" 
                className="arrow-icon" 
                onClick={handleArrowClick}
              />
            </div>
            <span className="bank-name">AZOV Банк</span>
            <button className="top-up-button" onClick={handleTopUpClick}>
              <span className="button-text">Пополнить</span>
            </button>
          </div>

          <div className="payment-card medium-rectangle">
            <div className="card-header">
              <span className="amount">75 000 ₽</span>
              <img 
                src={ArrowIcon} 
                alt="Arrow" 
                className="arrow-icon" 
                onClick={handleArrowClick}
              />
            </div>
            <span className="payment-limit">Лимит на оплату частями</span>
            <span className="no-orders">Активных заказов нет</span>
          </div>
        </div>

        <div className="orders-section">
          <div 
            className="qr-code-card small-rectangle" 
            onClick={handleQrCodeClick}
          >
            <img src={QrCodeIcon} alt="QR Code" className="qr-code" />
          </div>

          <div className="order-card" onClick={() => handleOrderClick()}>
            <img src={FurCoatIcon} alt="Fur Coat" className="order-image" />
            <div className="order-info">
              <span className="order-status">Заказ можно забирать</span>
              <span className="order-location">Москва, Глухачева 11</span>
              <span className="order-schedule">Ежедневно: 9:00-22:00</span>
            </div>
          </div>

          <div className="order-card" onClick={() => handleOrderClick()}>
            <img src={EarringsIcon} alt="Earrings" className="order-image" />
            <div className="order-info">
              <span className="order-status">Заказ можно забирать</span>
              <span className="order-location">Москва, Глухачева 11</span>
              <span className="order-schedule">Ежедневно: 9:00-22:00</span>
            </div>
          </div>

          <div className="order-card" onClick={() => handleOrderClick()}>
            <img src={BearIcon} alt="Bear" className="order-image" />
            <div className="order-info">
              <span className="order-status">Заказ можно забирать</span>
              <span className="order-location">Москва, Глухачева 11</span>
              <span className="order-schedule">Ежедневно: 9:00-22:00</span>
            </div>
          </div>
        </div>

        <div className="profile-menu">
          <div 
            className="menu-item" 
            onClick={() => handleMenuClick('Покупки')}
          >
            <div className="menu-line"></div>
            <div className="menu-content">
              <div className="menu-text">
                <span className="menu-title">Покупки</span>
                <span className="menu-subtitle">Здесь можно купить что-то заново</span>
              </div>
              <img 
                src={ArrowIcon} 
                alt="Arrow" 
                className="menu-arrow" 
                onClick={(e) => {
                  e.stopPropagation();
                  handleArrowClick();
                }}
              />
            </div>
          </div>

          <div 
            className="menu-item" 
            onClick={() => handleMenuClick('Лист ожидания')}
          >
            <div className="menu-line"></div>
            <div className="menu-content">
              <span className="menu-title">Лист ожидания</span>
              <img 
                src={ArrowIcon} 
                alt="Arrow" 
                className="menu-arrow" 
                onClick={(e) => {
                  e.stopPropagation();
                  handleArrowClick();
                }}
              />
            </div>
          </div>

          <div 
            className="menu-item" 
            onClick={() => handleMenuClick('Избранное')}
          >
            <div className="menu-line"></div>
            <div className="menu-content">
              <span className="menu-title">Избранное</span>
              <img 
                src={ArrowIcon} 
                alt="Arrow" 
                className="menu-arrow" 
                onClick={(e) => {
                  e.stopPropagation();
                  handleArrowClick();
                }}
              />
            </div>
          </div>

          <div className="menu-line"></div>
        </div>
      </main>
    </div>
  );
}

export default ProfilePage;