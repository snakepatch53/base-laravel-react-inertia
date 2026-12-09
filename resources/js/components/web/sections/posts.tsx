import { PostT } from '@/types';
import { Link, usePage } from '@inertiajs/react';
import { ArrowRightIcon } from 'lucide-react';
import Button from '../button';
import SinglePost from '../single-post';
import Title from '../title';

export default function Posts() {
    const { posts } = usePage<{ posts: PostT[] }>().props;
    return (
        <section className="px-5 py-20 md:py-24">
            <div className="container mx-auto">
                <Title badge="BLOG" text="Landscaping Tips & Seasonal Guides" />
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {posts.slice(0, 6).map((post, i) => (
                        <SinglePost key={i} post={post} />
                    ))}
                </div>
                <Button as={Link} href={route('web.posts')} label="Visit Our Blog" icon={ArrowRightIcon} className="mx-auto mt-10 w-fit" />
            </div>
        </section>
    );
}
