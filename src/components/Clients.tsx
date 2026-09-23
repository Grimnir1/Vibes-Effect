
export default function Clients() {
    return (
        <section className="bg-gray-100 text-blue-700">
            <p className='text-center py-10 md text-5xl'>Our Clients</p>
            <main className='mx-auto grid grid-cols-2 md:grid-cols-4 gap-4'>
                <img src="https://res.cloudinary.com/dzdnu1rsc/image/upload/v1778833889/VIB_6279_tn1tgo.jpg" alt="Client 1" className='w-full h-auto object-contain' />
                <img src="https://res.cloudinary.com/dzdnu1rsc/image/upload/v1778834102/2025_NIGERIAN_INTERNATIONAL_TEA_FESTIVAL-172_rpj6le.jpg" alt="Client 2" className='w-full h-auto object-contain' />
                <img src="https://res.cloudinary.com/dzdnu1rsc/image/upload/v1778834378/VIB_4586_qvkg1h.jpg" alt="Client 3" className='w-full h-auto object-contain' />
                <img src="https://res.cloudinary.com/dzdnu1rsc/image/upload/v1778834107/2025_NIGERIAN_INTERNATIONAL_TEA_FESTIVAL-248_qngv5o.jpg" alt="Client 4" className='w-full h-auto object-contain' />
            </main>
        </section>
    )
}