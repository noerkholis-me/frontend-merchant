export function IconSource(name: string, extension?: string): string {
    return `/publicmedia/icons/${name}.${extension ?? 'svg'}`;
}

export function ImageSource(name: string, extension?: string): string {
    return `../assets/media/images/${name}.${extension ?? 'svg'}`;
}
