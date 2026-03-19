import React from 'react';

const ParcelDetailPage = ({ id }) => {
    return (
        <div>
            <h1>Parcel Detail for {id}</h1>
            <section>
                <h2>Live Demo Preview</h2>
                <iframe src={`https://yourdemoapp.com/demo/${id}`} width="600" height="400" title="Live Demo"></iframe>
            </section>
            <section>
                <h2>Asset Summary</h2>
                <p>Details about the parcel will go here. Include key features, dimensions, and any special notes.</p>
            </section>
            <section>
                <h2>Purchase Flow</h2>
                <button onClick={() => alert('Purchase initiated for parcel ' + id)}>Purchase Parcel</button>
            </section>
        </div>
    );
};

export default ParcelDetailPage;