import React from 'react'
import {useState} from 'react';

const CheckBox = () => {

    const [liked, setLiked] = useState(false);

    function handleChange(e) {
        setLiked(e.target.checked);
    }
  return (
    <>
    <label>
        <input type="checkbox" checked={liked}
        onChange={handleChange} />
        I like this 
    </label>

    <p> You {liked ? 'liked' : 'did not like'} this.</p>
    </>
  );
}

export default CheckBox;
