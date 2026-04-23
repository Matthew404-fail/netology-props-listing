import './App.css';
import './css/main.css';
import Listing from './components/Listing';
import data from './data/etsy.json';

export type ItemType = {
  listing_id: number;
  url: string | undefined;
  MainImage: {
    url_570xN: string | undefined;
  } | null;
  title: string | undefined;
  currencyCode: string | undefined;
  price: string | undefined;
  quantity: number | undefined;
};

const App = () => {
  const items: ItemType[] = data.map(
    (el): ItemType => ({
      listing_id: el.listing_id,
      currencyCode: el.currency_code,
      MainImage: { url_570xN: el.MainImage?.url_570xN },
      price: el.price,
      quantity: el.quantity,
      title: el.title,
      url: el.url,
    })
  );

  return <Listing items={items} />;
};

export default App;
