import { useTranslation } from 'react-i18next';
import { TemplateLobby } from '../catalog/TemplateLobby';
import { TemplateThumb } from '../catalog/TemplateThumb';
import { PRODUCT_PAGES, PRODUCT_PAGES_BASE } from './productPagesIndex';

/**
 * **The product pages' lobby** (`/templates/product-page`): a card per
 * product's site — its split hero as a wireframe, its name (the link to it),
 * what it shows and the site it follows.
 */
const ProductPagesLobbyMain = () => {
    const { t, i18n } = useTranslation();
    const list = new Intl.ListFormat(i18n.language, { type: 'conjunction' });
    return (
        <TemplateLobby
            lobby={PRODUCT_PAGES_BASE}
            title={t('templates.productLobby.title')}
            intro={t('templates.productLobby.intro')}
            testId="product-pages-lobby"
            cards={PRODUCT_PAGES.map((page) => ({
                id: page.id,
                name: t(page.titleKey),
                to: page.to,
                picture: <TemplateThumb kind={page.thumb} slot={page.slot} />,
                description: t(`templates.productLobby.pages.${page.id}`),
                meta: (
                    <>
                        {t('templates.productLobby.follows')}{' '}
                        {list.formatToParts(page.follows).map((part, index) => (part.type === 'element' ? <bdi key={index}>{part.value}</bdi> : part.value))}
                    </>
                ),
            }))}
        />
    );
};

export default ProductPagesLobbyMain;
