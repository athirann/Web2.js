

export default function release() {
riot.unmount('app');
route('release');

const release = riot.mount('release')[0];


document.querySelector('#mainbutton').onclick = () => {
    riot.unmount('release', true);
}



}