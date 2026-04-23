type ListingItemImageProps = {
  href: string | undefined;
  src: string | undefined;
};

const ListingItemImage = ({ href, src }: ListingItemImageProps) => {
  return (
    <div className="item-image">
      <a href={href}>
        <img src={src} />
      </a>
    </div>
  );
};

export default ListingItemImage;
