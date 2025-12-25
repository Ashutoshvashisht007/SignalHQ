const Video = () => {
    return (
        <div className='mt-10 w-full px-2'>
            <video controls
                autoPlay
                muted
                playsInline
                loop
                 className='w-full rounded-2xl max-w-6xl mx-auto'>
                <source src='/video.mp4' type='video/mp4' />
                Your browser does not support the video tag.
            </video>
        </div>
    )
}

export default Video