import Cards from './cards';
import Upload from './upload';

export default function Images() {
    return (
        <div className="container mx-auto flex h-full flex-col-reverse gap-5 sm:flex-row">
            <Cards />
            <Upload />
        </div>
    );
}
