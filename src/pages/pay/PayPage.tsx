import { useState } from 'react';
import './PayPage.css';

const TriangleIcon = '/triangle1.svg';
const AzovLogo = '/Azov.svg';
const ViosImage = '/VIOS.svg';
const EyelashesImage = '/eyelashes.svg';
const QcassaIcon = '/qcassa.svg';

function PayPage() {
  const [deliveryType, setDeliveryType] = useState<'pickup' | 'courier'>('pickup');
  const [paymentType, setPaymentType] = useState<'immediately' | 'onDelivery'>('immediately');
  const [paymentMethod, setPaymentMethod] = useState<'balance' | 'qcassa'>('balance');

  return (
    <div className="app">
      <div className="delivery-container">
        <div className="delivery-rectangle">
          <button 
            className={`delivery-btn ${deliveryType === 'pickup' ? 'active' : ''}`}
            onClick={() => setDeliveryType('pickup')}
          >
            <span className="btn-text">Пункт выдачи</span>
          </button>
          <button 
            className={`delivery-btn ${deliveryType === 'courier' ? 'active' : ''}`}
            onClick={() => setDeliveryType('courier')}
          >
            <span className="btn-text">Курьер</span>
          </button>
        </div>
      </div>

      <div className="divider-line"></div>

      <div className="delivery-address">
        <img src={TriangleIcon} alt="Location" className="location-icon" />
        <span className="address-text">Москва - Глухачева 11</span>
      </div>

      <div className="divider-line1"></div>

      <div className="payment-container">
        <div className="left-section">
          <div className="delivery-info">
            <span className="delivery-title">AZOV доставка</span>
          </div>

          <div className="products-section">
            <div className="products-row">
              <div className="product-item">
                <div className="delivery-details">
                  <span className="delivery-date">Завтра</span>
                  <span className="delivery-price">Доставка 0 ₽</span>
                </div>
                <img src={ViosImage} alt="VIOS" className="product-image" />
              </div>

              <div className="product-item">
                <div className="delivery-details">
                  <span className="delivery-date">Завтра</span>
                  <span className="delivery-price">Доставка 0 ₽</span>
                </div>
                <img src={EyelashesImage} alt="eyelashes" className="product-image" />
              </div>
            </div>
          </div>
        </div>

        <div className="vertical-divider"></div>

        <div className="right-section">
          <div className="payment-options">
            <span className="payment-title">Как оплатить заказ?</span>
            
            <div className="payment-buttons">
              <button 
                className={`payment-btn ${paymentType === 'immediately' ? 'active' : ''}`}
                onClick={() => setPaymentType('immediately')}
              >
                <span className="btn-text">Сразу</span>
              </button>
              <button 
                className={`payment-btn ${paymentType === 'onDelivery' ? 'active' : ''}`}
                onClick={() => setPaymentType('onDelivery')}
              >
                <span className="btn-text">При получении</span>
              </button>
            </div>

            <span className="payment-method-title">Способ оплаты</span>
            
            <div className="payment-methods">
              <div className="method-column">
                <button 
                  className={`method-btn ${paymentMethod === 'balance' ? 'active' : ''}`}
                  onClick={() => setPaymentMethod('balance')}
                >
                  <img src={AzovLogo} alt="AZOV Balance" className="method-icon" />
                </button>
                <span className="method-text">Баланс: 1488</span>
              </div>
              
              <div className="method-column">
                <button 
                  className={`method-btn ${paymentMethod === 'qcassa' ? 'active' : ''}`}
                  onClick={() => setPaymentMethod('qcassa')}
                >
                  <img src={QcassaIcon} alt="Юкасса" className="method-icon" />
                </button>
                <span className="method-text">Юкасса</span>
              </div>
            </div>

            <div className="total-section">
              <span className="total-text">Итого: 872</span>
              <button className="pay-button">
                <span className="pay-text">Оплатить</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PayPage;