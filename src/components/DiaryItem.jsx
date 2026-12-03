import React from 'react'
import "./DiaryItem.css"
import { getEmotionImage } from "./../util/getEmotionImage"
import Button from './Button'
import { useNavigate } from "react-router-dom";

const DiaryItem = ({ id, emotionId, createdDate, content }) => {
    const nav = useNavigate();

    return (
        <div className='DiaryItem'>
            <div onClick={() => nav(`/diary/${id}`)} className={`img-section bg-${emotionId}`}>
                <img src={getEmotionImage(emotionId)} alt="emotion icon" />
            </div>
            <div onClick={() => nav(`/diary/${id}`)} className="info-section">
                <div className="created-date">
                    {new Date(createdDate).toLocaleDateString()}
                </div>
                <div className="content">{content}</div>
            </div>

            <div className="button-section">
                <Button>
                    onClick={() => nav(`/edit/${id}`)}
                    text={"수정하기"}
                </Button>
            </div>
        </div>
    )
}

export default DiaryItem