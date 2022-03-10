export function IconSource(name: string, extension?: string): string {
    return `/media/icons/${name}.${extension ?? 'svg'}`;
}

export function ImageSource(name: string, extension?: string): string {
    return `/public/media/images/${name}.${extension ?? 'svg'}`;
}
