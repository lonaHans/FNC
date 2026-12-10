export default function Card({image, content,description,button}) {
    return (
        <div className="w-80 h-100 bg-gray-100 shadow-lg   mb-10 ">
            <img className="w-full h-40 object-cover "
                src={image} alt="Card"/>

            <h1 className="p-4 text-2xl text-slate-400">
                {description}
            </h1>

            <p className="p-4  text-slate-600">
                {content}
            </p>

            <div className= " flex justify-center items-center p-4 bg-green-400  text-white rounded-full mt-7 mx-10 ">
                {button}
            </div>
        </div>
    );
}