import Cards from './cards';
import Upload from './upload';

export default function Images() {
    return (
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_20rem]">
            <Cards />
            <div className="lg:sticky lg:top-24 lg:self-start">
                <Upload />
            </div>
        </div>
    );
}
